---
title: Build a desktop web app with a shared set of agent-ready components
description: The owner uses a desktop interface while agents can work with or without an open page.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-16
date: 2026-12-16
---

# ADR-0019: Build a desktop web app with a shared set of agent-ready components

## Context

The owner uses a desktop interface while agents can work with or without an open page. The prototype established the layout and interaction patterns. Reusing these patterns across features keeps the UI predictable for both people and agents.

## Decision

Build the desktop web app first in `apps/web` with React, Vite and shadcn/ui. Keep reusable components, design tokens, typography, icons, sidebar, forms and dialogs there as agreed in [ADR-0015](0015-package-layout.md). A desktop wrapper can reuse this interface when a workflow needs deeper macOS integration.

Use TanStack Router for stable links to important records and TanStack Query for fetching, caching and refreshing server data. Derive the HTTP client from the shared contract. Use i18next from the first screen. Default to Czech and offer English. Keep code and identifiers in English.

Let agents describe interactive content as data drawn from a predefined component catalog. ras validates the description, renders the components and maps their actions to authorized domain operations. An agent may supply form fields, table data, alternatives or a preview of changes. It cannot supply executable code or grant itself additional actions.

Apply [ADR-0014](0014-mcp-coverage.md) progressively using Vercel UI SDK for forms, tables, filters and scheduling. Test component behavior and agent control together. Keep the same operations available through server MCP with the browser closed.

## Consequences

- A link to a project opens that project directly. A successful edit refreshes affected lists and totals.
- Switching language changes labels and formatting while preserving record identifiers and the meaning of submitted choices.
- The owner can inspect a weekly description change on screen. An authorized agent can retrieve the same preview through MCP.
