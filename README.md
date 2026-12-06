# Tracker For Everything (Temp Name)

> From information to action.

**Status:** Planning / pre-v0.1.0. The features described here are planned, not yet verified as implemented.

## Overview

SignalForge is an extensible, event-driven personal intelligence and automation platform that monitors external information sources, detects meaningful changes, evaluates configurable conditions, and executes automated actions through reliable background processing.

## Motivation

Keeping track of internship postings, application updates, emails, product availability, and other changing information requires repeatedly checking disconnected sources. SignalForge aims to turn that manual work into configurable monitoring workflows while reducing irrelevant and duplicate notifications.

Career intelligence is the first use case, not the limit of the platform.

## Example workflow

Monitor a supported company's public career feed every hour. Normalize job postings, identify new listings, apply filters for software engineering internships in Southern Ontario, and create in-app notifications for matching changes. An unchanged feed should not produce repeated notifications.

## Planned MVP

- Monitor management, scheduled execution, and manual runs.
- HTTP/JSON collection and one permitted real-world career integration.
- Normalized records, snapshots, meaningful change detection and deduplication.
- Persistent execution history, basic rules and in-app notifications.
- Retry handling, idempotent processing and a functional deployed dashboard.

Later releases will explore GitHub release monitoring, application tracking, Gmail integration, additional sources and a tool-calling AI assistant. AI will be optional; the monitoring engine will work without it.

## Proposed technology stack

| Area | Technology |
| --- | --- |
| Web | React, Vite, TypeScript, Tailwind CSS |
| API | Node.js, NestJS, TypeScript |
| Data | PostgreSQL, Prisma; Supabase in production |
| Authentication | Supabase Auth |
| Background jobs | Redis, BullMQ |
| Collection | Fetch API; Cheerio or Playwright only when needed |
| Testing | Jest, Supertest; k6 when load testing is meaningful |
| Tooling | pnpm workspaces, Docker Compose, GitHub Actions |
| AI (post-MVP) | Provider-independent model integration; custom application tools |

## Architecture

A modular application with a REST API and independently running background workers. PostgreSQL holds authoritative business state. Redis/BullMQ coordinate background execution. Source adapters isolate provider-specific collection and normalization from the generic monitoring engine.

See [Architecture](ARCHITECTURE.md) for the proposed design and unresolved questions.

## Getting started

Application scaffolding and setup commands have not been established. This section will be updated after the first working local environment is verified.

Planned local prerequisites: Node.js LTS, pnpm, Git, Docker with Compose, and an editor such as VS Code. Exact supported versions will be recorded when the repository is initialized.

Do not commit credentials. An `.env.example` containing placeholders will be added when configuration is implemented.

## Documentation

| Document | Purpose |
| --- | --- |
| [Requirements](REQUIREMENTS.md) | Scope, behavior and acceptance criteria |
| [Architecture](ARCHITECTURE.md) | Proposed system design and technical decisions |
| [Roadmap](ROADMAP.md) | Milestones and development tasks |
| [Agent instructions](AGENTS.md) | Development conventions for coding assistants |
| [Learning journal](LEARNING.md) | Engineering learning and interview preparation |
| [Changelog](CHANGELOG.md) | Implemented changes and release history |
| [ADRs](docs/adr/) | Architectural decision records |

## License

Not selected. Choose a license before making the project available for reuse.
