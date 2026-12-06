# ADR-0009: Keep AI optional and tool-based

Status: Proposed / post-MVP
Date: 2026-12-06

## Context

Natural-language configuration and intelligent filtering can be useful, but model output is nondeterministic and external data is untrusted.

## Decision

Build SignalForge-specific agent orchestration and validated service tools using an existing LLM through a provider-independent integration. Start read-only; require approval for mutations. Deterministic services retain all business invariants.

## Alternatives considered

Prebuilt external agent; custom model training; direct database/code access by a model; no AI.

## Consequences and trade-offs

Useful interface without rebuilding a model; introduces cost, privacy, prompt injection and evaluation requirements. Free tiers and local models are candidates, not production guarantees.

## Verification or reconsideration criteria

After MVP, evaluate provider costs, privacy, tool-call quality and failure behavior; verify ownership, approvals, auditability and operation without AI.
