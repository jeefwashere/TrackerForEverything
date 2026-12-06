# ADR-0003: Use PostgreSQL as authoritative state

Status: Accepted direction
Date: 2026-12-06

## Context

Monitors, runs, events and notifications need durable state and integrity under retries and concurrency.

## Decision

Use PostgreSQL with Prisma for application persistence. Use unique constraints and transactions to enforce critical invariants. Use local Docker PostgreSQL for development.

## Alternatives considered

MongoDB; SQLite; Redis-only persistence.

## Consequences and trade-offs

Strong relational constraints and transactional semantics; requires migrations, careful query design, backups and transaction management. JSONB may help flexible source payloads but should not replace useful relational constraints.

## Verification or reconsideration criteria

Verify migrations, concurrent insert behavior and recovery with real database tests.
