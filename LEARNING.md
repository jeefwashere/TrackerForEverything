# Tracker For Everything (Temp Name) — Engineering Learning Journal

This journal belongs to the developer. Write explanations in your own words and include real evidence from implementations. The topics below are learning goals, not claims of completed work.

## Learning objectives

| Topic | Goal | Status |
| --- | --- | --- |
| Modular architecture | Explain module boundaries and dependency direction | To learn |
| TypeScript/NestJS | Understand validation, DI and service design | To learn |
| PostgreSQL/Prisma | Explain schema, indexes, transactions and uniqueness constraints | To learn |
| Redis/BullMQ | Explain scheduling, retries, job delivery and worker failure | To learn |
| Concurrency | Prevent stale writes, races and duplicate effects | To learn |
| Source adapters | Design stable identities and source-independent contracts | To learn |
| Reliability | Design recovery, backoff, reconciliation and failure isolation | To learn |
| Security | Enforce ownership, SSRF protection and safe credentials | To learn |
| Testing | Verify failure scenarios, concurrency and end-to-end behavior | To learn |
| DevOps | Reproducible setup, CI, deployment and observability | To learn |
| AI agents | Validate tool calls, enforce permissions and isolate AI from deterministic processing | Post-MVP |

## Entry template

### Topic: [topic]

- Date:
- Related feature / commit / ADR:
- Problem in my own words:
- My initial approach:
- Alternatives and trade-offs:
- Failure modes I considered:
- Final approach and rationale:
- Verification (actual commands, results, limitations):
- What I learned:
- What I still need to understand:
- Interview question and my answer:

## First design exercise — monitoring workflow

A career feed returns 20 listings, then 22 (two new matching internships), then the same 22. Only two notifications should be generated after the initial baseline.

Write your own answers:

1. Which entities/tables do I need and why?
2. What information belongs to a monitor versus a run?
3. How do I identify new postings reliably?
4. How do I prevent duplicate notifications when workers retry concurrently?
5. What happens when collection or persistence fails halfway through?

## Interview question bank

- Why a modular monolith instead of microservices?
- Why use PostgreSQL for business state and Redis for queue coordination?
- What happens if a worker crashes after committing but before acknowledging a job?
- Why does a unique constraint help when a check-then-insert can race?
- How do you prevent a stale snapshot from overwriting a newer observation?
- How do you reconcile PostgreSQL and Redis when enqueue fails?
- What does idempotency mean for a logical event versus a job attempt?
- Why is an allowlisted HTTP adapter safer than arbitrary user-defined URLs?
- How would you add a GitHub adapter without rewriting the monitoring engine?
- What should an AI agent be allowed to do, and which decisions must remain deterministic?

## Development journal

### 2026-12-06 — Project planning

Planned architecture: modular application, durable database state, separate queue workers and extensible adapters. Review and challenge these choices. No implementation or test results recorded yet.
