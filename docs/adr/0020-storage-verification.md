---
title: Verify the single-writer storage design before production
description: A successful response must remain valid after an instance stops or a deployment replaces it.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-16
date: 2026-12-16
---

# ADR-0020: Verify the single-writer storage design before production

## Context

A successful response must remain valid after an instance stops or a deployment replaces it. [ADR-0010](0010-cloud-run-with-sqlite-and-litestream.md) assumes a single writer and a complete replica. Cloud Run can briefly exceed its instance limit. Its local filesystem is ephemeral and Litestream replication is asynchronous.

## Decision

Use SQLite for local development. Keep the Cloud Run, SQLite, Litestream and Cloud Storage design as the production candidate. Before deploying real data, run an isolated experiment with synthetic records. Record which instance handled each request, which writes the client saw acknowledged and which records were recovered.

| Scenario                                                        | Required observation                                                                                         |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Overlapping instances or revisions                              | At most one writer can accept changes to the same database.                                                  |
| Process failure during a write or before replication catches up | Every acknowledged write survives. A retry of an uncertain write creates no duplicate.                       |
| Idle stop and cold start                                        | The restored service returns the same committed records.                                                     |
| Deployment under traffic                                        | The new revision preserves every acknowledged write. The old revision cannot continue writing after handoff. |
| Restore into an empty environment                               | Recovered records match the expected recovery point and the application can read them and accept new work.   |

Document how writer ownership and durability are enforced in addition to the test results. If the experiment loses an acknowledged write, permits competing writers or leaves either guarantee unproven, reopen the production database decision before proceeding.

Take independent automated backups daily and before each migration. Periodically restore a backup into an isolated environment, start the application and verify representative reads and writes. Keep the recovery path independent of the live replica.

## Consequences

Local work can proceed while the production storage choice remains conditional. Replication supports restarts. Independent backups allow recovery after a bad change reaches the replica. The experiment and recovery drills require their own recorded results.
