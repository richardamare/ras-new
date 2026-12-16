---
title: The owner signs in with Google, and each agent has its own API token
description: ras is reachable from the internet, so every request needs an identity.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-11
date: 2026-12-11
---

# ADR-0009: The owner signs in with Google, and each agent has its own API token

[ADR-0017](0017-mcp-clients.md) adds OAuth for MCP clients. Each connection still identifies an individual agent.

## Context

ras is reachable from the internet, so every request needs an identity. The owner chose how to sign in, out of Google sign-in, a passkey, and a password or magic link. The owner picked Google sign-in.

## Decision

The owner signs in to the web app with Google through OAuth in ras itself, and only the owner's account is allowed. Each agent calls the API and the MCP server with its own token, so every card shows which agent sent it.

## Consequences

The web app, the API and the MCP server run in one service, as ADR-0010 requires. Identity-Aware Proxy would guard all of it and lock the agents out, so ras checks both the owner's Google sign-in and the agents' tokens itself.
