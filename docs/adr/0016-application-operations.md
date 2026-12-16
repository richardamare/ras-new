---
title: Use a modular monolith with transactional commands and queries
description: A decision can change several records while multiple agents are working on the same task.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-16
date: 2026-12-16
---

# ADR-0016: Use a modular monolith with transactional commands and queries

## Context

A decision can change several records while multiple agents are working on the same task. A lost response can cause a caller to repeat a successful write. The owner needs a reliable current view and a history of how it changed.

## Decision

### Application structure

Build a modular monolith using the [two apps and four packages](0015-package-layout.md). Keep backend features in the application package, with one public interface per module. Use TypeScript package exports, oxlint import rules and CI checks to enforce those boundaries, including imports between feature folders.

Use Effect throughout the backend. Compose services, configuration and resources through layers. Use Effect Schema for shared inputs, results and typed domain errors. Keep the HTTP and MCP handlers for a feature together in the CLI app. Both call the same application operations.

The CLI loads the layers needed for the selected command. Use `ras serve` for the HTTP API and MCP server, `ras migrate` for migrations, `ras doctor` for diagnostics, `ras backup` for backups and `ras collect` for local collection. Introduce commands as their functionality is built.

### State and consistency

Commands change state. Queries read it. Both use the same relational database. Store current state in tables and retain a separate history of important changes. Reading current state requires no event replay.

Use Effect SQL, explicit SQL, migrations and typed repositories in `packages/store`. Each feature owns the rules for writing its tables. Keep database access behind the corresponding repositories. Use UUIDv7 for entity identifiers.

Make writes idempotent. Retrying the same command after a lost response returns the original result, including any created identifiers. A different command cannot reuse the same request identity to change the operation. Check record versions on edits. Return a conflict and the current authorized version when another writer changed the record.

Commit the required changes, history and durable follow-up work in one transaction. Publish domain events such as `TaskCompleted` for work that can follow asynchronously. A rolled-back command leaves no pending side effect. Support batch commands with a preview and a result. The owner approves the reviewed set of changes.

Soft-delete user records with history or references. Ordinary lists omit them. Authorized history and existing work logs retain their references.

### Time

Store instants in UTC and keep the relevant time zone separately. Default to `Europe/Prague`. Keep all-day events and work log dates as calendar dates. Recurring events follow local wall time across daylight saving changes.

## Consequences

- A repeated work log command after a timeout produces one log and one history entry.
- If an agent edits a task after the owner previews a batch, ras reports the conflict before applying a stale change.
- A weekly 09:00 meeting stays at 09:00 local time when the UTC offset changes.
