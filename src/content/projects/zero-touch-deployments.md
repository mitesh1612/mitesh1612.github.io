---
title: Zero-touch deployments
model: DP–19
summary: Rebuilt how Azure Load Testing ships, from build to every region.
org: Microsoft
started: "2023-01"
ended: "2023-12"
stack: [Azure DevOps, CI/CD, Canary releases]
stats:
  - { value: "19", label: "regions, up from 11" }
  - { value: "53", unit: "%", label: faster CI builds }
color: black
---

## The problem

Releases needed a lot of manual steps, which kept them slow and made adding regions expensive.

## What I built

Pipelines that cover build orchestration, pilot and canary rollout, validation and promotion without anyone pushing buttons. I also built independent developer environments that the team now uses.

## What changed

The service went from 11 to 19 regions with weekly releases. Along the way we cut infrastructure costs by $20K a month and Playwright CI build time from 81 to 38 minutes.
