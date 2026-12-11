---
title: ras is built in TypeScript with Effect on Node
description: The owner chose the stack for ras.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-11
date: 2026-12-11
---

# ADR-0008: ras is built in TypeScript with Effect on Node

## Context

The owner chose the stack for ras, out of TypeScript with Effect, TypeScript without Effect, and .NET. The owner picked Effect. The repository already runs on pnpm and Node 26 with oxlint and oxfmt.

## Decision

ras is built in TypeScript with Effect on Node 26, with pnpm as the package manager.

## Consequences

The HTTP API and the MCP server use Effect's own modules rather than a separate web framework.
