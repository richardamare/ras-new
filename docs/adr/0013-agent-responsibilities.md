---
title: Keep agent identity, authority and work history independent of the provider
description: Several agents can contribute to one project and each can work across several threads.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-15
date: 2026-12-15
---

# ADR-0013: Keep agent identity, authority and work history independent of the provider

## Context

Several agents can contribute to one project and each can work across several threads. A cloud assistant, a local project thread and a script may each act as an agent. The owner needs to know who acted, what they could access and how a result was reached.

## Decision

### Identity and access

An agent has an identity independent of its provider. It can update its own profile, including its description, capabilities, current focus and reported sources, without approval. The owner controls grants separately. Claiming a capability in a profile grants no access.

Grant permissions to individual agents by operation and scope. For example, an agent can have permission to read one space's calendar and prepare its timesheet. The same grants govern every interface, including search.

### Threads, routines and runs

A thread preserves context across runs. An agent may use several threads. A long-running thread can cover a project or a recurring responsibility such as timesheet review.

Record each routine's purpose, instructions, frequency or trigger, responsible agent, last run and next scheduled run when applicable. An external system can schedule and execute it. Record each run's start, end, status, short result and links to the tasks or cards it produced.

An agent can create a task for another agent, attach sources, state the expected outcome and follow progress. Record the handoff in the task's history. The agent that sent a card reads its answer on its next run, as defined in [ADR-0003](0003-agents-read-answers-wakeups-come-later.md). Active wake-ups can follow where the platform supports them.

### Sources and history

One source can support several projects, tasks, cards and work logs. Preserve the link to the original. A task's timeline includes comments, status changes, handoffs, decisions and links to results.

Keep the actor, time and previous values for significant changes, including profile updates, decisions and timesheet corrections. Retain the original suggestion, the owner's correction and any reason the owner gave. Agents can use that history to improve later proposals.

Long-term knowledge, instructions, procedures and scripts belong in the owner's knowledge repository. ras holds current work, decisions and history. Global search covers projects, tasks, comments, events, sources, agents and past decisions.

## Consequences

- A calendar agent can describe a newly connected source. The owner still decides whether it may read that source through ras.
- A meeting transcript can explain three tasks and support a single timesheet entry. Searching for the meeting can locate the related work within the caller's grants.
- A reporting thread can learn from a corrected allocation while the owner can still inspect the original suggestion.
