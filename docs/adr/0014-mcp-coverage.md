---
title: Make every work operation available through MCP
description: The owner works directly in ras and through agents with different interfaces.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-15
date: 2026-12-13
---

# ADR-0014: Make every work operation available through MCP

## Context

The owner works directly in ras and through agents with different interfaces. [ADR-0002](0002-agents-talk-to-ras-over-api-and-mcp.md) covers exchanging cards and answers. The owner also needs agents to work with projects, calendars and timesheets while the desktop app is closed.

## Decision

Expose every domain query and action through server MCP, including global search. The HTTP API, MCP and desktop interface share one implementation of domain rules and permissions. A caller must be able to supply structured input and read the result without rendering a view. Availability through MCP preserves the owner's exclusive decisions and each agent's grants.

Use Vercel UI SDK progressively for agent interaction with forms, tables, filters and scheduling. Verify each component before relying on its agent controls. WebMCP can expose operations on the open page where supported. Background agents use the server independently of browser support.

Extend the card presentation in [ADR-0006](0006-card-answers.md) with tables, forms, time selection, document previews, comparisons and editable proposals. Preserve the choice, text and dismissal paths. The owner can inspect a batch, change individual proposals and approve the reviewed set together.

## Consequences

- An owner-authorized client can list tasks, show open descendants and offer the same completion choices as the desktop app. Completing the entire group requires explicit confirmation.
- The owner can split an unassigned interval, inspect evidence and correct a work log through either interface.
- For a weekly description, show which drafts will change. Preserve confirmed days and the individual activities behind each log.
- The owner can adjust one entry in a batch of 25 and approve the resulting set once. The external period still requires separate submission by the owner.
- A card answered in one client stays answered when another client opens an older copy.
