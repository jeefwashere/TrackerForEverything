# ADR-0007: Separate source adapters from the monitoring engine

Status: Accepted direction
Date: 2026-12-06

## Context

Career intelligence is the first use case, but unrelated monitoring integrations must be possible.

## Decision

Define a small adapter contract for validated configuration, normalized stable record identity, meaningful fields, completeness and typed failures. Keep provider-specific collection/normalization out of generic execution.

## Alternatives considered

Embed career logic in worker; generic workflow DSL and plugin framework upfront.

## Consequences and trade-offs

Improves testability and extensibility; abstraction may need refinement after real source integrations. Avoid arbitrary scripts and speculative plugin interfaces.

## Verification or reconsideration criteria

Add a GitHub release adapter after MVP and document where the contract needed revision.
