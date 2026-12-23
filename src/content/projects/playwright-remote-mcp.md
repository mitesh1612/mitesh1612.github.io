---
title: Playwright Remote MCP
model: PW–MCP
summary: A remote MCP server that lets AI agents drive real cloud browsers.
org: Microsoft
started: "2026-08"
ended: "2026-11"
stack: [C#, Orleans, Playwright, MCP]
stats:
  - { value: "200", unit: "K", label: browser sessions }
  - { value: "2.2", unit: "M", label: browser minutes }
color: orange
---

## The problem

MCP calls are stateless. A browser session is not: it has pages, cookies and a running process that has to live somewhere. AI agents needed both to work together.

## What I built

I designed and built Playwright Remote MCP using Orleans, which connects stateless MCP requests to the stateful browsers in our existing cloud browser infrastructure.

## What changed

It powers the Browser Automation Tool in Microsoft Foundry, which is now generally available. So far it has run 200K browser sessions and 2.2M browser minutes in production.
