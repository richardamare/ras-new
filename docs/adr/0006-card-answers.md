---
title: A card is answered with the agent's buttons, a dismissal or a text reply
description: The owner chose how a card gets answered.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-11
date: 2026-12-11
---

# ADR-0006: A card is answered with the agent's buttons, a dismissal or a text reply

[ADR-0014](0014-mcp-coverage.md) extends how a card presents the decision and collects input.

## Context

The owner chose how a card gets answered, out of a fixed approve, postpone and reject set, buttons from the agent, or buttons from the agent plus a dismissal and a text reply. The owner picked the last. The proposal noted that dismissal reasons can feed back into what ras shows, and that a text reply is what the owner sends from a chat agent on the phone.

## Decision

The agent gives each card one to three buttons of its own. Every card can also be dismissed with a reason, or answered with a short text reply. The reasons are already handled, stale, not relevant and wrong context.

## Consequences

The web app and chat agents share one answer path. A fixed button set would keep the agent from offering a choice of its own, such as "send version B".
