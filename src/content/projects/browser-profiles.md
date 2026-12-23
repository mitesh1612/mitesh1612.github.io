---
title: Browser Profiles
model: BR–PRF
summary: Save a browser's state once and reuse it across many sessions.
org: Microsoft
started: "2025-09"
ended: "2026-02"
stack: [Playwright, Browser state]
color: white
---

## The problem

Agents that work behind a login need the browser to remember who they are, across many sessions running at once.

## What I built

I designed and built Browser Profiles end to end for Azure Playwright Workspaces. A profile saves browser state and restores it into new sessions, at scale and in parallel.

## What changed

Authenticated agent workflows and reusable browser identities work without signing in every time.
