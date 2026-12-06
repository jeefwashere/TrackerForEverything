# ADR-0008: Define idempotency and concurrency safeguards

Status: Proposed
Date: 2026-12-06

## Context

A job may be retried after partial failure or delivered more than once. Different runs can overlap and race to advance a baseline.

## Decision

Proposed direction: durable run identity, database uniqueness for logical event and notification identities, atomic baseline/event/notification/success transaction, and per-monitor serialization or optimistic version checks. Reconcile stranded execution intents. Exact key design and locking/recovery mechanism remain open.

## Alternatives considered

Queue job IDs alone; application-level check then insert; database transactions and locks; optimistic concurrency; transactional outbox.

## Consequences and trade-offs

Database invariants are robust across processes; locking/version retries and reconciliation increase complexity. No claim of exactly-once job delivery. Event identity must account for legitimate future changes.

## Verification or reconsideration criteria

Developer must propose schema and identity semantics; verify concurrent delivery, crash-after-commit, stale snapshot and enqueue-failure cases with integration tests.
