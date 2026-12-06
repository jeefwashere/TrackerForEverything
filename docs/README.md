# Architecture Decision Records

Each ADR captures context, decision, alternatives, consequences and reconsideration criteria. Accepted means the design direction was agreed in project planning, not that it has been implemented. Proposed records require review before adoption. Supersede decisions with a new record rather than silently rewriting their history.

| ID | Decision | Status |
| --- | --- | --- |
| [0001](0001-modular-monolith.md) | Modular monolith with separate worker processes | Accepted direction |
| [0002](0002-nestjs-backend.md) | NestJS and TypeScript | Accepted direction |
| [0003](0003-postgresql.md) | PostgreSQL as authoritative state | Accepted direction |
| [0004](0004-supabase.md) | Supabase hosted PostgreSQL and Auth | Accepted direction |
| [0005](0005-bullmq-redis.md) | Redis and BullMQ for jobs | Accepted direction |
| [0006](0006-monorepo.md) | pnpm workspace monorepo | Accepted direction |
| [0007](0007-source-adapters.md) | Source adapter boundary | Accepted direction |
| [0008](0008-idempotency.md) | Idempotent effects and concurrency strategy | Proposed |
| [0009](0009-agent-architecture.md) | Optional AI assistant and tool-calling agent | Proposed, post-MVP |

Additional ADRs to write when justified: frontend choice, scheduling and recovery, authorization, deployment, retention, and detailed rule semantics. IDs in this folder follow the file names in the documentation discussion; they replace the earlier illustrative register numbering.

## Template

```markdown
# ADR-NNNN: Title

Status: Proposed / Accepted / Superseded
Date: YYYY-MM-DD

## Context
## Decision
## Alternatives considered
## Consequences and trade-offs
## Verification or reconsideration criteria
```
