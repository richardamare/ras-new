---
title: Serve one MCP endpoint with tools scoped to each agent
description: Agents use different sign-in methods and have different grants.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-16
date: 2026-12-16
---

# ADR-0017: Serve one MCP endpoint with tools scoped to each agent

## Context

Agents use different sign-in methods and have different grants. [ADR-0014](0014-mcp-coverage.md) makes every domain operation available through MCP. [ADR-0013](0013-agent-responsibilities.md) limits each agent to the operations and data the owner grants it.

## Decision

Serve all modules through one `/mcp` endpoint. Name tools after domain operations, for example `create_card`, `answer_card`, `complete_task`, `log_work` and `update_my_profile`. Map them to the same commands and queries as HTTP.

Keep the owner's Google sign-in and direct agent tokens from [ADR-0009](0009-google-sign-in-and-agent-tokens.md). Also support OAuth for MCP clients. Each connection identifies one agent. Both authentication methods use that agent's current grants. Acting for the owner requires explicit authority for the requested operation and scope.

List only tools the agent may use. Check authorization again for every call and every affected record. Apply the same restrictions to search, changed records, batch previews, conflict details and results. An agent's profile describes its capabilities and cannot grant permissions.

Return structured results and a concise text summary. Give long lists pagination and filters, including changes since the last check, project membership and date ranges where applicable. A client can resume an interrupted read without skipping changes.

## Consequences

- An agent that can create cards and read its own answers sees those tools. Calling a hidden queue tool directly still fails.
- An agent can lose a grant after discovering a tool. Its next call must respect the revocation.
- A client with no visual renderer can inspect a batch and act on it under the same rules as the desktop app.
