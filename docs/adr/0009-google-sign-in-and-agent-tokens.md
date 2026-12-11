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

## Context

ras is reachable from the internet, so every request needs an identity. The owner chose how to sign in, out of Google sign-in, a passkey, and a password or magic link. The owner picked Google sign-in. The proposal noted that on Google Cloud, Identity-Aware Proxy gives Google sign-in without login code in ras.

## Decision

The owner signs in to the web app with Google, and only the owner's account is allowed. Each agent calls the API and the MCP server with its own token, so every card shows which agent sent it.

## Consequences

Identity-Aware Proxy guards only the owner's web app. The API and the MCP server sit outside it and check the agent's token themselves.
