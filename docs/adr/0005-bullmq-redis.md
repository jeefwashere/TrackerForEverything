# ADR-0005: Use Redis and BullMQ for background work

Status: Accepted direction
Date: 2026-12-06

## Context

Monitoring requires scheduled, manual and retriable tasks that run separately from synchronous API requests.

## Decision

Use BullMQ/Redis for job execution and scheduling coordination. Keep durable run and monitor state in PostgreSQL. Design for repeated delivery and reconcile queue/database divergence.

## Alternatives considered

In-process timers; PostgreSQL-backed queue; managed queue service.

## Consequences and trade-offs

Established job infrastructure and separate workers; additional deployment dependency and failure modes. Queue deduplication alone does not guarantee unique durable effects.

## Verification or reconsideration criteria

Test retries, restart, failed enqueue, stalled jobs and concurrent delivery before relying on the queue. Select scheduling specifics in a later ADR.
