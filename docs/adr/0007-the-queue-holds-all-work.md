---
title: The queue holds all of the owner's work, and cards carry no secrets
description: ras runs on Google Cloud, so every card leaves the owner's machines.
author: owner
status: accepted
approved-by: [owner]
approved-on: 2026-12-11
date: 2026-12-11
---

# ADR-0007: The queue holds all of the owner's work, and cards carry no secrets

[ADR-0011](0011-work-and-decisions.md) replaces the rule that all work lives in the queue. The restrictions on card content below still apply.

## Context

ras runs on Google Cloud, so every card leaves the owner's machines. The owner chose between full cards for all work, cards that carry only a link for some of it, and keeping part of the work out of ras. The owner picked full cards for all work, because a card carries no secrets.

## Decision

The queue holds all of the owner's work with the same full cards.

## Consequences

An agent writes no secrets into a card: no credentials, no personal data of other people, no source code.
