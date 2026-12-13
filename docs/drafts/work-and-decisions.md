---
title: Keep work, decisions and reported time separate
description: A task can outlive a decision and span several days of work.
author: owner
status: proposed
approved-by: []
approved-on:
date: 2026-12-13
---

# Keep work, decisions and reported time separate

## Context

A task can outlive a decision and span several days of work. An agent may need an answer before it can continue. The owner can also record time without receiving a card or creating a task.

[ADR-0001](../adr/0001-the-needs-you-queue-is-the-core.md) puts the queue first. [ADR-0007](../adr/0007-the-queue-holds-all-work.md) represents all work as cards. This proposal changes what the queue contains. It leaves the delivery order and the restrictions on card content in place.

## Decision

Keep a task open until its outcome is complete. A task can have several cards over its lifetime. Each card has one sending agent and at most one answer. Answering the card removes it from the queue. Closing the task is a separate decision, even when one action does both.

The owner or an agent can create a task without a project. The task can stay independent or join a project later. Assigning a project preserves the task’s history.

Tasks form trees of arbitrary depth. Each subtask has one direct parent and shares its project when there is one. A task cannot be its own ancestor.

When someone tries to complete a task, ras checks for open subtasks at every depth. If any remain, ras lists them and offers to complete just the selected task or finish it together with the listed subtasks. Only an explicit choice to finish them together closes the subtasks. Cancelling leaves the whole tree unchanged.

The owner can log time directly on a project or on a task at any depth. A task total includes its own work logs and those of all its descendants. Each log counts once in each applicable total, including the project total.

A task or card can cite several sources. A single meeting transcript may explain three tasks and support a decision on just one of them.

A calendar event can have several preparation tasks. A task can have several work blocks. Scheduling work and asking for a decision are independent, so a scheduled task can still need the owner.

Use evidence to propose a timesheet. Count overlapping observations of the same work once. Leave unexplained intervals for the owner to split or classify. Neither an elapsed reservation nor an unattended run establishes that the owner worked.

Each work log carries its own ticket, date, duration and description. A project’s default ticket is a suggestion for new logs. A presales call can count towards a project while using the general presales ticket.

The owner may apply a weekly description to existing and new drafts for the chosen ticket and week. Preserve individual task links, dates and durations. Confirming a day locks its entries. Sending a report elsewhere is a separate action.

## Consequences

- The owner can capture a reminder to reply to a message and complete it without creating or selecting a project.
- Approval of an authentication design answers a card. Implementation stays open. A later question about the same task gets its own card.
- If Backend is complete but Sign-in is still open beneath it, completing Authentication still prompts the owner about Sign-in.
- Authentication has two subtasks, Frontend and Backend. Backend has a Sign-in subtask. Logging 30 minutes on Frontend and 45 minutes on Sign-in gives Backend 45 minutes, Authentication 75 minutes and the project 75 minutes. Both logs can share a ticket and a description.
- A 45-minute gap can contain 30 minutes of work on another project and a 15-minute break. An agent running for 37 minutes during that gap adds no time to either project.
- A training log can have a ticket and no project. A personal appointment can appear on the timesheet without a work log.
