---
title: Collect evidence near its source and synchronize incrementally
description: Some sources are reachable only from a particular machine or agent.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-16
date: 2026-12-16
---

# ADR-0018: Collect evidence near its source and synchronize incrementally

## Context

Some sources are reachable only from a particular machine or agent. External services can change while ras is idle. A retry after an interruption must preserve the owner's decisions and avoid duplicate records.

## Decision

Keep ras independent of any language model. External agents interpret evidence and propose work. ras validates proposals, computes totals, records decisions and enforces grants.

Run the local collector as `ras collect` on the always-on Mac. It reads local thread and session exports, Git activity and other authorized local sources. It prepares evidence for the reporting thread described in [ADR-0012](0012-planning-and-reporting.md). Raw transcripts can remain local. The thread sends relevant summaries, references and proposed entries to ras.

### Ownership and placement

| Data                                             | Authority                        | Where access happens                                               |
| ------------------------------------------------ | -------------------------------- | ------------------------------------------------------------------ |
| Calendar events                                  | The originating calendar service | Authorized cloud connectors for Google Calendar and Reclaim        |
| Personal mail                                    | The mailbox provider             | An authorized agent or cloud connector                             |
| Restricted work mail and calendars               | The original provider            | Only the authorized local agent on the Mac                         |
| Tickets                                          | Jira                             | A connector with access to the relevant projects                   |
| Synchronized work logs                           | Tempo                            | An authorized connector that preserves external record identifiers |
| Procedures, scripts and durable knowledge        | The owner's knowledge repository | The agents and tools that use them                                 |
| Tasks, cards, links, drafts and decision history | ras                              | The shared application operations                                  |

Each connector translates its source into a common domain representation. Keep the source identity and a checkpoint for each stream. Advance the checkpoint only after the corresponding data has been recorded. Replaying a range must reconcile the same source records without duplicating them.

### Background work

Use a durable job queue with attempt history, retries after failures and manual reruns. Trigger cloud work from an external scheduler or an incoming request so the service can scale to zero. Persist pending work before acknowledging it. Keep the job queue separate from the owner's decision queue.

## Consequences

- A cloud agent can use an authorized summary without receiving the connector credentials or the full local transcript.
- An interrupted import can repeat its last page. One session seen in two exports contributes evidence once.
- When a remote write has an uncertain outcome, reconcile it with the external record before retrying. A correction updates the existing work log.
