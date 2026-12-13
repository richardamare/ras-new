---
title: Make every work operation available through MCP
description: The owner works directly in ras and through agents with different interfaces.
author: owner
status: proposed
approved-by: []
approved-on:
date: 2026-12-13
---

# Make every work operation available through MCP

## Context

The owner works directly in ras and through agents with different interfaces. [ADR-0002](../adr/0002-agents-talk-to-ras-over-api-and-mcp.md) covers exchanging cards and answers. The owner also needs agents to work with projects, calendars and timesheets.

## Decision

Expose every domain query and action through MCP. The owner’s interface and MCP share the same rules, permissions and results. An interactive view may present an operation, but a client must also be able to complete it with structured input and read its result without rendering that view.

An agent can update its own profile without approval. The update describes the agent’s work and grants no access. An operation reserved for the owner requires the owner or an agent authorized to act for the owner.

## Consequences

- A client can list a project’s tasks, schedule a work block, review a proposed timesheet and record an answer without opening the desktop app.
- When a task has open descendants, an MCP client receives the same list and completion choices as the owner’s interface. Completing the entire group requires explicit confirmation.
- A client can preview which drafts a shared description will affect and apply it to the same ticket and week. Confirmed days stay unchanged.
- A card offers the same choices, free text and dismissal reasons in every client. An answer remains final when another client opens an older copy of the card.
