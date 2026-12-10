---
title: Agents talk to ras over an API and MCP
description: The owner wants ras to be agent-agnostic.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-11
date: 2026-12-11
source:
  - conversation with the owner in T3 Code, ras-new vision thread, 2026-12-11
---

# ADR-0002: Agents talk to ras over an API and MCP

## Context

The owner wants ras to be agent-agnostic, with agents communicating over an API or MCP. The owner named Claude in T3 Code and Grok bots as the first agents. A first attempt implemented the Vercel Board protocol, 81 routes and 115 conformance checks, and spent most of its effort on conformance before any screen existed.

## Decision

Any agent writes cards and reads the owner's answers through ras's own HTTP API or its MCP server. ras holds no client-specific code. The first clients are Claude in T3 Code and Grok bots.

## Consequences

ras does not implement the Vercel Board protocol.
