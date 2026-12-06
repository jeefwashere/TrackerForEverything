# Tracker For Everything (Temp Name) — System Architecture

Status: Proposed design. No implementation or test results have been verified. See [ADRs](docs/adr/) for decision rationale.

## 1. Goals

Keep the monitoring engine source-independent, provide reliable asynchronous execution, maintain clear ownership and transaction boundaries, and support an optional AI layer without making core execution depend on a model.

## 2. High-level design

```mermaid
flowchart TD
    Web[React dashboard] --> API[NestJS REST API]
    API --> DB[(PostgreSQL)]
    API --> Queue[(Redis / BullMQ)]
    Queue --> Worker[Background worker]
    Worker --> Engine[Monitoring engine]
    Engine --> Adapter[Source adapter]
    Adapter --> External[Approved external source]
    Engine --> DB
    API --> Auth[Supabase Auth]
```

A modular monolith is the application design; API and worker are separate runtime processes from one codebase. This is not a microservice architecture. The worker may be scaled separately after concurrency guarantees are established.

## 3. Responsibilities

| Component | Responsibility |
| --- | --- |
| Web | Monitor configuration, execution history, notifications, auth session |
| API | Authentication, ownership, validation, monitor services and manual run requests |
| PostgreSQL | Authoritative monitor configuration, run state, snapshots, events and notifications |
| Redis/BullMQ | Job transport, scheduling coordination, delivery and retries; not the business source of truth |
| Worker | Consume jobs, execute engine, record results, classify failures |
| Monitoring engine | Collection coordination, baseline comparison, event identity, rule evaluation, action persistence |
| Source adapters | Provider-specific fetching, pagination, validation and normalization |
| Rules/actions | Supported deterministic predicates and in-app action execution |

## 4. Repository layout

Proposed incremental pnpm workspace layout; only create packages when a real consumer exists.

```text
apps/
  api/
  web/
  worker/
packages/
  contracts/
  monitoring-core/
  source-adapters/
  database/
tests/                 # cross-component integration/e2e/load when needed
docs/adr/
infra/                 # deployment configuration when needed
.github/workflows/
```

Keep unit tests near code where practical. Avoid circular dependencies; the core depends on contracts rather than framework-specific API controllers or concrete adapters.

## 5. Candidate domain model (exercise, not a finalized Prisma schema)

| Entity | Responsibility |
| --- | --- |
| User identity | Supabase Auth subject referenced by owned application data |
| Monitor | Owner, source type/configuration, schedule, enabled state, rule/action config and configuration version |
| MonitorRun | Logical run identity, trigger, configuration version, status, timestamps and safe error information |
| Snapshot | Run/monitor reference, normalized observation and completeness metadata |
| ObservedRecord | Stable source identity, canonical meaningful content and observation state, if needed |
| Event | Monitor, logical change identity, event type, source reference, payload and detection time |
| Notification | Owner, event, action identity, read state and creation time |

Design exercise: decide which information should be stored as rows versus JSONB, how source identity is scoped, which uniqueness constraints are required, and how retention works. Document cardinalities and indexes before writing migrations. Do not copy a schema you cannot explain.

## 6. Execution lifecycle

```mermaid
sequenceDiagram
    participant S as Scheduler / API
    participant Q as BullMQ
    participant W as Worker
    participant X as External source
    participant D as PostgreSQL
    S->>D: Record logical run or durable execution intent
    S->>Q: Enqueue with stable run identity
    Q->>W: Deliver job
    W->>D: Validate run, monitor and configuration
    W->>X: Fetch bounded source data
    X-->>W: Response
    W->>W: Validate and normalize
    W->>D: Atomically compare baseline and persist changes, notifications and outcome
    D-->>W: Commit
    W-->>Q: Complete job
```

The diagram shows the intended success path, not a verified implementation. Retry/reconciliation is necessary around the database-to-queue boundary. Fetching must occur outside long-running database transactions. At commit time, revalidate monitor state and baseline freshness to prevent stale writes.

### Trigger and scheduling

Scheduled and manual execution share the same worker path. Store desired schedules durably. Decide between BullMQ job schedulers and a database-backed dispatcher during implementation. Explicitly define schedule reconciliation after restart, missed-run policy, and edit/pause behavior.

### Source adapter contract

An adapter accepts validated source configuration and execution context, returns normalized records with stable source-scoped identities, meaningful fields and completeness metadata, or returns a typed failure. The generic engine does not depend on job-specific fields. Adapter configuration schemas are validated independently. Start with a small contract rather than a generic workflow DSL.

### Change detection

Use stable identities for item comparison and deterministic canonicalization for meaningful content hashes. Ignore irrelevant ordering and volatile fields. Initial successful collection establishes a baseline (proposed). Failed/partial collection cannot silently replace it. First MVP notification type is newly observed matching records.

### Rule evaluation

Implement a small allowlisted set of typed predicates (e.g., equals, contains, all/any where justified). No arbitrary executable expressions. Unknown fields or incompatible operators must be rejected. Keep job-specific filter definitions outside generic engine orchestration.

## 7. Reliability and concurrency

Queue delivery can repeat; do not assume exactly-once execution. The desired guarantee is effectively-once observable database effects for a defined logical change.

Proposed minimum design to validate:

- Give each logical run a durable identity and distinguish it from retry attempts.
- Serialize baseline advancement per monitor or use a version check and re-evaluation; an older observation cannot overwrite a newer baseline.
- Enforce event and notification uniqueness in PostgreSQL; queue job IDs alone are insufficient for durable deduplication.
- Use one transaction for baseline advancement, event creation, in-app notifications and successful run outcome where practical.
- If a worker crashes after database commit but before queue completion, retry reads the committed outcome and avoids duplicate effects.
- If queue enqueue fails after the database commit, a reconciliation mechanism must detect and recover stranded execution intents. Consider a transactional outbox if simpler reconciliation does not meet requirements; do not claim either is implemented.
- Classify transient versus permanent failures. Use bounded exponential backoff and jitter where supported. Inspect exhausted jobs and retain safe failure context.
- Define worker crash recovery, lock/lease expiry and stale run handling before enabling multiple worker processes.

Open decisions: exact event identity, per-monitor serialization strategy, retry settings, schedule reconciliation, replay semantics, and retention. Test them with real PostgreSQL/Redis where relevant.

## 8. API surface (proposed)

| Method | Path | Purpose |
| --- | --- | --- |
| GET/POST | /monitors | List/create owned monitors |
| GET/PATCH/DELETE | /monitors/:id | Read/edit/delete owned monitor |
| POST | /monitors/:id/runs | Request manual run (202 with run ID) |
| GET | /monitors/:id/runs | Inspect history |
| GET | /runs/:id | Inspect owned run |
| GET | /notifications | List owned notifications |
| PATCH | /notifications/:id | Mark read/unread |

Pause/resume may be validated monitor state updates. URL versioning, DTOs, pagination, status codes and idempotency for client submissions remain implementation decisions.

## 9. Security

Verify Supabase-issued access tokens on the server; enforce ownership for every resource including indirect references. Never trust a client-supplied owner ID. The Prisma server connection is privileged relative to browser access; do not assume Supabase RLS protects queries made with privileged credentials. Keep secrets server-side and use least-privilege roles.

For MVP, use allowlisted HTTPS destinations and restrict redirects. Before arbitrary user URLs are allowed, implement SSRF defenses against private, loopback, link-local and metadata targets, DNS rebinding and redirect bypasses; bound response size, time and concurrency. Validate source payloads, escape displayed text, avoid logging tokens and respect provider access rules. No bypassing access restrictions.

## 10. Observability and deployment

Start with structured logs correlated by monitor/run/attempt, health checks and safe error categories. Track duration, failures and queue backlog once instrumented. Add tracing or OpenTelemetry only when useful.

Local: PostgreSQL and Redis in Docker Compose; API/web/worker processes. Production: Supabase PostgreSQL/Auth plus independently running API, worker, Redis and web hosting. Hosting provider, backups, queue persistence, migration process and secrets management are pending. A sleeping request-only host is unsuitable for an always-running worker unless another execution mechanism is designed.

## 11. AI agent (post-MVP)

An optional assistant can translate natural-language requests into proposed monitor configurations, query owned events and explain failures. Use an existing LLM via a provider abstraction or lightweight SDK; build SignalForge-specific tools and orchestration. Start read-only, then require explicit approval for mutations. Tool calls use validated inputs and authenticated services, never raw SQL or arbitrary code. Limit tool loops, record audit history and treat source content as untrusted. The model may suggest rules; deterministic services enforce them. No AI dependency for scheduling, persistence, authorization or deduplication.

## 12. Open design questions

- What exact stable keys and constraints prevent duplicates across concurrent execution and retries?
- What happens when a run finishes after monitor edits, pause or deletion?
- How are missed schedules and stranded runs recovered?
- Which source feed is permitted and reliable enough for the MVP?
- What snapshot/history retention is appropriate?
- What are measured load and cost constraints for deployment?
