---
title: Organize ras as two apps and four shared packages
description: A single operation can involve several features and must behave consistently across HTTP and MCP.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-16
date: 2026-12-16
---

# ADR-0015: Organize ras as two apps and four shared packages

## Context

A single operation can involve several features and must behave consistently across HTTP and MCP. For example, completing a task can require inspecting its descendants, asking for confirmation and recording the outcome. A package for each feature would force these collaborators to publish interfaces before we know which operations they need to share.

## Decision

Use a pnpm workspace with two applications. `apps/cli` runs commands and hosts the HTTP API and MCP server. `apps/web` contains the desktop web interface and its UI components. Keep deployment files in `deploy/` and documentation in `docs/`.

| Package             | Responsibility                                                                   |
| ------------------- | -------------------------------------------------------------------------------- |
| `packages/domain`   | Shared types, schemas, domain errors and pure rules without I/O                  |
| `packages/contract` | Public request, result and error contracts shared by handlers and clients        |
| `packages/store`    | Database configuration, migrations and repositories                              |
| `packages/core`     | Application operations that coordinate domain rules, permissions and persistence |

`core` is the working name for the application package. Organize its Effect services by feature under `src/`. Start with folders for `projects`, `tasks`, `decisions`, `calendar`, `timesheets`, `agents` and `sources` as those features are built.

HTTP and MCP handlers call the same application operations as required by [ADR-0014](0014-mcp-coverage.md). Keep the web app dependent on public contracts and domain types. Use package exports and import checks to keep repository access and feature internals behind their interfaces.

## Consequences

- A change to the task completion rules in [ADR-0011](0011-work-and-decisions.md) has one implementation for both entry points.
- Feature folders share a package, so import checks must also cover imports within it.
- Extract a feature into a separate package when its callers need an independently enforced interface. Adding a screen alone does not require another package.
