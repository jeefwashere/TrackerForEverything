# Tracker For Everything (Temp Name) — Development Roadmap

Status: Planning. Start date: December 6, 2026. Target MVP: December 31, 2026. Budget: approximately 2 hours per day (52 hours total). All items are unverified and unchecked. Dates are targets, not guarantees.

## Release milestones

| Version | Scope | Exit criteria |
| --- | --- | --- |
| v0.1.0 | Monitoring engine MVP | Deployed, authenticated career workflow; reliable change detection and notifications |
| v0.2.0 | Extensible monitoring | GitHub release adapter validates core abstraction; improve reliability based on real use |
| v0.3.0 | Career intelligence | Application tracking, permitted Gmail integration, OA detection and analytics |
| v0.4.0 | AI assistant | Validated extraction and read-only conversational queries; evaluate providers and privacy |
| v0.5.0 | Tool-calling agent | User-approved monitor configuration, validated tools, bounded execution and audit logs |
| v1.0.0 | Stable platform | Usability, reliability, security, documentation and extensibility validated |

Versions after v0.1.0 are proposed and have no committed release dates.

## December 2026 — daily plan

### Phase 1: Planning and foundations

| Day | Date | Task / exit condition | Done |
| --- | --- | --- | --- |
| 1 | Dec 6 | Review documentation, propose domain model and execution flow; initialize repository | [ ] |
| 2 | Dec 7 | Confirm source access and semantics; draft schema, constraints and ADRs | [ ] |
| 3 | Dec 8 | Scaffold minimal pnpm workspace, API/web/worker; local PostgreSQL and Redis | [ ] |
| 4 | Dec 9 | Configure Prisma, migrations and seed/test fixtures; verify connectivity | [ ] |
| 5 | Dec 10 | Implement monitor create/read/list, validation and unit tests | [ ] |
| 6 | Dec 11 | Implement edit/pause/resume/delete and ownership checks | [ ] |
| 7 | Dec 12 | Verify API integration and auth; review progress and cut unnecessary scope | [ ] |

### Phase 2: Monitoring engine

| Day | Date | Task / exit condition | Done |
| --- | --- | --- | --- |
| 8 | Dec 13 | Wire BullMQ and worker; execute manual run with durable identity | [ ] |
| 9 | Dec 14 | Implement scheduling and recovery/reconciliation design | [ ] |
| 10 | Dec 15 | Implement adapter contract and safe HTTP/JSON collection | [ ] |
| 11 | Dec 16 | Integrate permitted career feed; verify normalized fixture records | [ ] |
| 12 | Dec 17 | Implement baseline and meaningful change detection | [ ] |
| 13 | Dec 18 | Implement transactional event deduplication and concurrency safeguards | [ ] |
| 14 | Dec 19 | Implement rules, retries and persistent run history; review engine | [ ] |

### Phase 3: Dashboard and notifications

| Day | Date | Task / exit condition | Done |
| --- | --- | --- | --- |
| 15 | Dec 20 | Persist in-app notifications atomically with event effects | [ ] |
| 16 | Dec 21 | Dashboard authentication and monitor list / creation | [ ] |
| 17 | Dec 22 | Monitor edit, pause, manual run and run history UI | [ ] |
| 18 | Dec 23 | Notifications UI and end-to-end happy path | [ ] |

### Phase 4: Integration and reliability

| Day | Date | Task / exit condition | Done |
| --- | --- | --- | --- |
| 19 | Dec 24 | Integration tests: retries, duplicate jobs and concurrent runs | [ ] |
| 20 | Dec 25 | Failure tests: timeout, invalid snapshot, restart, queue interruption; buffer if unavailable | [ ] |
| 21 | Dec 26 | Authorization, SSRF review, bug fixes and release readiness assessment | [ ] |

### Phase 5: Deployment and release

| Day | Date | Task / exit condition | Done |
| --- | --- | --- | --- |
| 22 | Dec 27 | Choose hosting based on cost and persistent worker support; set up production resources | [ ] |
| 23 | Dec 28 | CI pipeline, migrations, deployment and secrets | [ ] |
| 24 | Dec 29 | Production smoke tests, schedule checks and observability | [ ] |
| 25 | Dec 30 | Fix defects, verify MVP gates, update README and record demo if ready | [ ] |
| 26 | Dec 31 | Release v0.1.0 if gates pass; otherwise document remaining blockers and revise target | [ ] |

## Scope controls

Protect the first end-to-end workflow and ownership, safe source access, deduplication and failure recovery. Cut extra integrations, UI polish, generic workflow configuration and optional instrumentation before compromising correctness. Do not add AI to compensate for unfinished deterministic functionality.

## Definition of done

Acceptance criteria met; code reviewed; relevant tests actually executed; security and failure cases considered; documentation updated; developer can explain implementation. A date passing does not mark a task complete.

## Backlog

- GitHub release integration and adapter contract tests.
- Application records and status transitions; Gmail OAuth with secure token handling.
- Additional monitoring sources and notification channels.
- AI extraction, provider abstraction, read-only assistant, then approval-based tools.
- Benchmark and tune only after a representative workload is measured.

## Session update template

- Date / time spent:
- Completed (with commit/test evidence):
- In progress:
- Blockers and changed decisions:
- Next smallest useful task:
