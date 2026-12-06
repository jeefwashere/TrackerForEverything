# ADR-0002: Use NestJS and TypeScript

Status: Accepted direction
Date: 2026-12-06

## Context

The developer has C# and ASP.NET Core experience and wants to expand backend skills while sharing a language across web and worker.

## Decision

Use NestJS for the REST API and TypeScript across the workspace. Keep monitoring logic independent of HTTP controllers.

## Alternatives considered

ASP.NET Core (familiar, mature ecosystem); Express or Fastify (lighter but fewer prescribed boundaries).

## Consequences and trade-offs

NestJS provides conventions and DI but introduces framework learning and setup overhead. TypeScript types do not replace runtime validation.

## Verification or reconsideration criteria

Reconsider if framework complexity materially blocks the MVP; record evidence rather than switching for novelty.
