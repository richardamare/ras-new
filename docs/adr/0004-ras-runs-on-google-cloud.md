---
title: ras runs on Google Cloud
description: Grok bots run in the cloud, so they reach ras only over the internet.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-11
date: 2026-12-11
source:
  - conversation with the owner in T3 Code, ras-new vision thread, 2026-12-11
---

# ADR-0004: ras runs on Google Cloud

## Context

Grok bots run in the cloud, so they reach ras only over the internet. The owner chose where ras runs, out of a small cloud host, an always-on machine at home behind a tunnel, or the machine first and the cloud later. The owner picked Google Cloud, where the current version of ras already runs.

## Decision

ras runs on Google Cloud.

## Consequences

ras is reachable from the internet at all times, so every endpoint needs authentication from the start.
