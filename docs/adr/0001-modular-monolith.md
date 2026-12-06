# ADR-0001: Adopt a modular monolith

Status: Accepted direction
Date: 2026-12-06

## Context

One developer, limited time, no measured need for independent services. Background execution should not block the API.

## Decision

Use one modular application codebase with independently running API and worker processes. Keep clear service/module boundaries.

## Alternatives considered

Microservices; unstructured monolith; serverless-only execution.

## Consequences and trade-offs

Less operational overhead and easier local testing; module coupling and independent deployment may require future work. Worker scaling still requires concurrency safeguards.

## Verification or reconsideration criteria

Reconsider when measured workload, isolation or deployment constraints justify service extraction.
