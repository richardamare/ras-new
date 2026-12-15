---
title: Separate calendar plans, observed activity and reported time
description: Calendar reservations, concurrent agent runs and the owner's actual work can cover the same minutes.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-15
date: 2026-12-15
---

# ADR-0012: Separate calendar plans, observed activity and reported time

## Context

Calendar reservations, concurrent agent runs and the owner's actual work can cover the same minutes. One ticket can cover many different activities. The owner needs to check uncertain time and reuse reporting descriptions without losing the detail of the work.

## Decision

### Planning

Calendars are independent of spaces. A space supplies a default calendar for new work blocks. Availability combines busy intervals from every calendar, including hidden ones. Free events and declined invitations leave the time available.

An event can have several related tasks. A task can have several work blocks. The owner can also reserve a block for an entire project or general work. Agents can check availability, flag conflicts and prepare drafts on request. The owner chooses the time and confirms a block before an agent creates or moves it.

### Reconstructing the day

The owner can start and stop a timer explicitly. The day can also be reconstructed without a timer. Local scripts prepare evidence from conversations, coding sessions, calendars, commits, reviews, work messages and manual records. A dedicated long-running thread interprets that evidence using the owner's working procedures and prepares a draft timesheet. Full transcripts can stay on the originating machine.

Count the owner's time once across overlapping sources. A reservation ending or an agent running alone establishes no time worked. If the owner works on a second project while an agent runs on the first, attribute the owner's time to the second project.

Combine related intervals by adding their durations. Preserve the original intervals and leave unexplained gaps unassigned. The owner can split a gap between work, breaks and personal time. Flag gaps and shortfalls against the space's daily target. The target never supplies missing minutes.

### Work logs and tickets

A ticket exists independently of a project. Several projects can use the same ticket. General tickets cover activities such as administration, presales and training, even without a task or project.

Each work log records one date, duration, ticket and reporting description. It retains the activity and any project or task attribution independently of the reporting description. A project can suggest a default ticket. The owner can override it for each log.

A ticket can suggest a saved or recently used description. A weekly description takes precedence for that ticket and week. The owner can apply it to existing and new drafts, then edit individual descriptions. Preserve dates, durations and links. Confirmed days stay unchanged.

A task total includes its direct logs and those of all descendants. Count each log once in every applicable total. Project totals follow the recorded project even when a general ticket was used or the task later moves.

### Review and synchronization

| State         | Meaning                                            |
| ------------- | -------------------------------------------------- |
| `Draft`       | The owner or an agent prepared an entry for review |
| `Reviewed`    | The owner checked the entry                        |
| `Synced`      | The reporting system recorded the entry            |
| `Sync failed` | The synchronization attempt failed                 |

Confirming a day locks its entries. The owner can explicitly reopen the day. Preserve earlier values and distinguish a correction to an already synchronized entry from a new entry. Only the owner can submit the entire period in the external system.

Track monthly and quarterly allocations. Show time worked, time already reported, remaining capacity and projected use at period end separately.

## Consequences

- Two 15-minute discussions separated by an unexplained half hour can produce a 30-minute log. The gap stays available for review.
- A 45-minute gap can contain 30 minutes on a second project and a 15-minute break. A concurrent 37-minute agent run adds no time.
- Authentication has two subtasks, Frontend and Backend. Backend has a Sign-in subtask. Logging 30 minutes on Frontend and 45 minutes on Sign-in gives Backend 45 minutes, Authentication 75 minutes and the project 75 minutes. Both logs can share a ticket and description.
- A presales call can count towards a project while using the general presales ticket. A training log can stand alone.
