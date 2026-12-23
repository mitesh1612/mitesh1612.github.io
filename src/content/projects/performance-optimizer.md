---
title: Performance Optimizer
model: PF–OPT
summary: Runs load tests across app configurations and recommends the cheapest one that keeps up.
org: Microsoft
started: "2023-10"
ended: "2024-07"
stack: [Azure Functions, App Service, Load testing]
color: yellow
---

## The problem

Picking the right plan, instance size and instance count for an app is mostly guesswork, and guessing high costs money.

## What I built

Performance Optimizer changes an app's configuration, runs a load test against each setup, and compares the results statistically. It works on Azure Functions and App Service and is built so more Azure services can be added.

## What changed

Teams get a recommendation backed by measured throughput and cost instead of a guess.
