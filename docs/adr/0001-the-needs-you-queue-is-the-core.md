---
title: The needs-you queue is the core of ras
description: The owner chose what ras has to do for them in its first week.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-11
date: 2026-12-11
---

# ADR-0001: The needs-you queue is the core of ras

[ADR-0011](0011-work-and-decisions.md) narrows the queue to pending decisions. The queue still ships first.

## Context

The owner chose what ras has to do for them in its first week, out of a needs-you queue, a board of agents' work, the owner's day, and mail. The owner picked the queue. The proposal noted that comparable tools converge on a queue of what needs the owner instead of chat.

## Decision

ras is a queue of cards. Each card is a piece of work an agent prepared that waits on the owner's decision.

## Consequences

Tasks, threads, a calendar, work blocks, hour tracking and mail can come later, around the queue. None of them ships before it.
