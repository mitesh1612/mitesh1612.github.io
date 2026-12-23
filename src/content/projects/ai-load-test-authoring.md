---
title: AI-assisted load test authoring
model: LT–AI
summary: Record a browser session, get a working load test, refined by AI.
org: Microsoft
started: "2024-08"
ended: "2025-05"
stack: [Microsoft Foundry, LLM evaluation, Load testing]
stats:
  - { value: "100", unit: "+", label: subscriptions }
  - { value: "400-500", label: test runs a month }
color: blue
---

## The problem

Writing a load test script by hand is slow, and most people stop before they get a test that runs.

## What I built

It started as a hackathon prototype. Recorded browser interactions are turned into executable load tests, and a model cleans them up. I also built the AI framework under it: per-task model selection, prompt orchestration, automated model deployment and LLM-judge evaluations. Other AI features in Azure Load Testing now use it too.

## What changed

More than 100 subscriptions use it, creating 400 to 500 test runs a month. Evaluated output quality is above 4 out of 5.
