---
title: Keep work, decisions and reported time separate
description: A task can outlive a decision and span several days of work.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-15
date: 2026-12-13
---

# ADR-0011: Keep work, decisions and reported time separate

## Context

A task can outlive a decision and span several days of work. The owner can also receive a question without a task or record time without creating one.

This decision revises the scope of the queue in [ADR-0001](0001-the-needs-you-queue-is-the-core.md) and [ADR-0007](0007-the-queue-holds-all-work.md). The queue remains the first delivery. The restrictions on card content still apply across all spaces.

## Decision

### Spaces and projects

A space groups projects, standalone tasks and reporting settings. A project can be the entire unit of work. The owner can schedule time, record work and attach sources directly to it.

A project holds its purpose, goals, documents, repositories, links, instructions and related threads. Several agents and threads can work on one project. Its status is `Active`, `On hold`, `Completed` or `Archived`. Archiving preserves history, work logs and sources.

### Tasks

A task may have no project. Assigning a project later preserves its history. Each task has one assignee, either the owner or an agent. Contributors can add comments and results. Estimates, deadlines and priorities are optional. A deadline says when the outcome is due. Work blocks reserve time to deliver it.

| Status        | Meaning                                   |
| ------------- | ----------------------------------------- |
| `Inbox`       | Captured and awaiting triage              |
| `Todo`        | Accepted for work                         |
| `In progress` | Work has started                          |
| `Blocked`     | Progress depends on something outstanding |
| `Review`      | A result awaits inspection                |
| `Done`        | The outcome is complete                   |
| `Cancelled`   | The work was called off                   |

Important, Suggested, Scheduled and Resolved are views. A task can be important, scheduled and in progress at the same time. Dependencies can cross projects. Each occurrence of a recurring task has its own completion history.

Tasks form trees of arbitrary depth. A subtask has one direct parent and shares its project when there is one. A task cannot be its own ancestor. Moving a task between projects moves its entire subtree. Existing work logs retain their original attribution.

Before completing a task, list every open descendant, including those beneath a completed parent. Offer to complete the selected task alone or complete it together with the listed descendants. The group requires explicit confirmation. Cancelling leaves the tree unchanged.

Completing the last open subtask offers to complete the parent if it is still open and has no remaining open descendants. The parent stays open until explicitly completed. This rule applies at each level.

### Cards and the queue

Each card has one sending agent and at most one answer. A task can have several unanswered cards at once. A card can also stand alone. The queue shows unanswered cards across agents and spaces that currently need the owner.

The owner may snooze a card until a chosen time. The card leaves the visible queue and returns if it still awaits an answer. Its sender can update or withdraw it while unanswered, including during a snooze. Withdrawal retires the request. A dismissal records the owner's answer and reason.

Answering a card removes it from the queue. Completing a task requires an explicit action, even when one action also answers a card. The answer remains final. A follow-up question gets its own card.

## Consequences

- A reminder to reply to a message can be completed without choosing a project.
- Approval of an authentication design can leave implementation open. A second agent can still be waiting for approval of a draft reply on the same task.
- If Backend is complete but Sign-in is open beneath it, completing Authentication still prompts the owner about Sign-in. Completing Sign-in alone never silently completes Authentication.
- [ADR-0012](0012-planning-and-reporting.md) defines which time counts towards each task and project. [ADR-0014](0014-mcp-coverage.md) covers the same decisions through every interface.
