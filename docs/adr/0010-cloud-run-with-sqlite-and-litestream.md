---
title: ras runs as one Cloud Run service with SQLite replicated to Cloud Storage
description: The current version of ras already runs this way on Google Cloud, within the free tier.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-11
date: 2026-12-11
---

# ADR-0010: ras runs as one Cloud Run service with SQLite replicated to Cloud Storage

[ADR-0020](0020-storage-verification.md) makes production use conditional on verifying single-writer access and recovery of acknowledged writes. The instance limit alone cannot establish either guarantee.

## Context

The current version of ras already runs this way on Google Cloud, within the free tier, with Terraform and deploys from GitHub Actions. The owner chose where ras keeps its data, out of SQLite with Litestream, Cloud SQL for Postgres, and Firestore. The owner picked SQLite with Litestream.

## Decision

ras runs as one Cloud Run service with at most one instance. Its database is a SQLite file on the instance's disk. Litestream restores it from a Cloud Storage bucket at start and sends every write back to that bucket.

## Consequences

Only one process may write to SQLite, so the service never scales past one instance, and a deploy stops the old instance before the new one starts. The web app, the API and the MCP server share that one service. The Terraform and the deploy workflow of the current version are the starting point.
