# ADR-0006: Use a pnpm workspace monorepo

Status: Accepted direction
Date: 2026-12-06

## Context

Web, API and worker share contracts and evolve together. One developer benefits from atomic changes across components.

## Decision

Use a pnpm workspace with apps and shared packages created only when needed. Keep package dependency direction explicit.

## Alternatives considered

Multiple repositories; one package without workspace boundaries; heavier monorepo build tooling.

## Consequences and trade-offs

Shared contracts and simpler coordinated changes; workspace configuration and potential coupling. Do not add build orchestration unless necessary.

## Verification or reconsideration criteria

Reconsider if build times, team boundaries or deployment needs create measurable friction.
