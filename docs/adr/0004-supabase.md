# ADR-0004: Use Supabase for production database and authentication

Status: Accepted direction
Date: 2026-12-06

## Context

The MVP needs managed persistent PostgreSQL and authenticated users without building an identity provider.

## Decision

Use Supabase PostgreSQL and Auth in production, with server-side token verification and explicit service-layer ownership checks. Storage is deferred until required.

## Alternatives considered

Self-hosted PostgreSQL and custom auth; other managed PostgreSQL and identity providers.

## Consequences and trade-offs

Less operational work; external service dependency, connection management, plan limits and auth integration. Privileged ORM connections do not automatically enforce user RLS.

## Verification or reconsideration criteria

Check current hosting limits, migration workflow, backups, auth setup and connection compatibility before deployment.
