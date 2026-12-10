---
title: Agents read the owner's answers, and wake-ups come later
description: The owner chose how an agent learns that a card was answered.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-11
date: 2026-12-11
source:
  - conversation with the owner in T3 Code, ras-new vision thread, 2026-12-11
---

# ADR-0003: Agents read the owner's answers, and wake-ups come later

## Context

The owner chose how an agent learns that a card was answered, out of the agent reading the answer, ras waking the agent, or reading first and waking later. The owner picked reading first and waking later. The proposal noted that each client needs its own wake-up bridge, and that waking a running T3 Code thread from outside is unproven.

## Decision

An agent learns the owner's answer by asking ras over MCP on its next run.

## Consequences

ras calling an agent back is a later, optional addition: a webhook that starts a Grok bot routine or wakes a T3 Code thread. The first version does not depend on it.
