# Tracker For Everything (Temp Name) — Requirements

Status: Initial specification, subject to review. Requirement IDs are stable references; changes should be documented.

## 1. Vision and users

SignalForge turns changing external information into relevant, actionable signals. The initial user is a job seeker monitoring software engineering opportunities. The generic platform should accommodate unrelated sources without rewriting its execution engine.

## 2. Scope

MVP: one user-facing monitoring workflow from configuration through collection, change detection and in-app notification. Support authenticated ownership, scheduled and manual runs, and a permitted career data source. A generic HTTP/JSON adapter should be restricted to safe, approved destinations initially.

Out of MVP: arbitrary user code, visual workflow editing, complex orchestration, browser scraping where not permitted, Gmail/OAuth integrations, AI agents, resume matching, recruitment analytics, email/SMS/webhook delivery, and unrelated source integrations. GitHub release monitoring is the first planned extensibility check after MVP.

## 3. Terminology

- **Monitor:** saved configuration describing a source, schedule, condition and action.
- **Run:** one logical execution of a monitor; retries are attempts of that execution.
- **Snapshot:** a successfully collected and normalized observation of a source, with completeness metadata.
- **Record:** a normalized item with a stable source identity and meaningful fields.
- **Event:** a detected change in a monitor's observed records.
- **Notification:** an in-app action result visible to the monitor owner.

## 4. Functional requirements

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| FR-001 | Authentication and ownership | An authenticated user can access only their own monitors, runs, events and notifications. |
| FR-002 | Monitor management | Users can create, list, read, edit, pause, resume and delete owned monitors; invalid configurations are rejected. |
| FR-003 | Scheduled execution | Enabled monitors run at a validated interval; a paused or deleted monitor does not initiate new runs. |
| FR-004 | Manual execution | An enabled owned monitor can be queued manually and its run identifier returned without waiting for source collection. |
| FR-005 | Source collection | A configured adapter fetches HTTP/JSON data with bounded requests and validates the response. |
| FR-006 | Career source | At least one real public career feed is integrated using permitted access; fixtures are available for deterministic tests. |
| FR-007 | Normalization | Source records expose stable identities and meaningful normalized fields independent of response ordering. |
| FR-008 | Snapshots | Successful observations are stored; failed or incomplete collections do not replace the trusted baseline. |
| FR-009 | Change detection | The engine detects newly observed items; supported meaningful updates are distinguishable from unchanged records. |
| FR-010 | Deduplication | Repeated collection, retry or concurrent processing of the same logical change does not produce another event. |
| FR-011 | Rule evaluation | Users can configure supported deterministic conditions; matching events create the configured action. |
| FR-012 | In-app notifications | Matching events produce an owned notification with source information; users can view and mark notifications read. |
| FR-013 | Run history | Users can inspect queued, running, successful and failed runs, timestamps and safe failure information. |
| FR-014 | Retry handling | Transient failures are retried within defined limits; permanent failures are recorded rather than retried indefinitely. |
| FR-015 | Dashboard | Users can manage monitors, see status and history, and view notifications in a usable React interface. |
| FR-016 | Deployment | The API, frontend, worker, database and queue operate in a deployed environment with a documented setup. |

## 5. Non-functional requirements

| ID | Requirement | Verification approach |
| --- | --- | --- |
| NFR-001 | Idempotency | Replay a logical run and verify no duplicate events or notifications. |
| NFR-002 | Consistency | Inject a failure during persistence; no partial baseline/event/notification commit is visible. |
| NFR-003 | Concurrency safety | Test simultaneous execution requests and duplicate worker delivery. |
| NFR-004 | Durability | Restart API/worker and verify persisted monitor configuration and run history. |
| NFR-005 | Failure isolation | A failed source does not prevent unrelated monitors from completing. |
| NFR-006 | Security | Test ownership, input validation, SSRF controls, and redaction of credentials. |
| NFR-007 | Observability | Logs correlate monitor ID, run ID and attempt without leaking sensitive data. |
| NFR-008 | Extensibility | After MVP, add a GitHub release adapter without changing generic scheduling or persistence contracts unnecessarily. |
| NFR-009 | AI independence | All core monitoring functions work without an AI provider or API key. |
| NFR-010 | Reproducibility | A fresh development environment can be initialized using documented commands and checked-in configuration. |

Do not assign arbitrary performance guarantees. Establish measurable latency, throughput and recovery targets after obtaining a representative baseline.

## 6. User stories

### US-001 — Create a monitor (FR-001–003)
As a job seeker, I want to configure an hourly career monitor so that I do not repeatedly check a site manually.

Acceptance: an approved source and valid interval can be saved; the monitor belongs to the authenticated user; its schedule is eventually reconciled with durable configuration.

### US-002 — Detect a new opportunity (FR-005–012)
As a job seeker, I want to receive only relevant new opportunities.

Acceptance: first observation contains 20 listings; the next contains two additional matching listings; exactly two notifications are created; a third unchanged observation creates none.

### US-003 — Investigate a failure (FR-013–014)
As a user, I want to know why a monitor failed.

Acceptance: a timeout or invalid response is visible in run history; transient retries are bounded; an unsuccessful collection does not erase a previously valid baseline.

### US-004 — Control execution (FR-002–004)
As a user, I want to pause and manually run monitors.

Acceptance: manual execution returns a run ID; disabled or deleted monitors reject new runs; resume restores scheduling. In-flight behavior follows the documented policy.

## 7. Proposed business rules (confirm during design)

- Initial successful run establishes a baseline without notifying on all existing records. Existing records remain available for inspection; a future opt-in may notify on initial discovery.
- Stable provider item IDs are preferred over titles or URLs. Hashes of selected normalized fields detect meaningful content changes.
- MVP notifications are triggered by new matching items. Update/removal notification rules are deferred until their semantics are defined.
- A partial or untrusted snapshot cannot imply removals. Disappearance and reappearance semantics require a documented policy before support.
- One logical run may have multiple attempts. A genuinely new run receives a new identity.
- Proposed pause policy: no new runs; an already executing run may finish under its captured configuration. A deleted monitor must not create new user-visible notifications after deletion is committed. Retention/deletion details remain open.
- A monitor uses a bounded schedule interval, source-specific limits and validated configurations; exact limits are to be set per integration.

## 8. Post-MVP capabilities

Application tracking, Gmail/OA detection, GitHub monitoring, price/availability monitoring, website changes, infrastructure checks, academic announcements, richer actions, AI-assisted extraction and an optional conversational agent. Any model output must be validated and external content treated as untrusted.

## 9. MVP release gate

- The career workflow succeeds against a real permitted source and deterministic fixtures.
- Unchanged data, retries and duplicate delivery do not create duplicate notifications.
- Source failure, restart and authorization scenarios pass relevant tests.
- The dashboard and deployed services are usable by the developer.
- Setup, architectural limitations, and test evidence are documented.
- No planned feature is presented as implemented until verified.
