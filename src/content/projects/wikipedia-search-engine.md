---
title: Wikipedia search engine
model: WK–SRC
summary: A search engine over the full English Wikipedia dump, written from scratch in Python.
started: "2018-10"
stack: [Python, Information retrieval, Inverted index]
ended: "2018-10"
stats:
  - { value: "56", unit: "GB", label: dump indexed }
  - { value: "11", unit: "h", label: to build the index }
  - { value: "5", unit: "s", label: per ranked query }
links:
  - { label: source on github, href: "https://github.com/mitesh1612/Wiki-Search-Engine" }
color: blue
---

## The problem

Search a 56 GB Wikipedia XML dump on a single machine, without a search library, and get ranked results back in seconds.

## What I built

A parser that streams the dump and writes partial inverted indexes to disk every few thousand pages, with stemming and per-field postings for title, body, infobox, categories, references and links. A merge step combines them into sorted chunks with a small secondary index on top, so a query only reads the chunks it needs. Queries can be plain text or target fields, like `t:gandhi b:salt march`.

## What changed

The full dump indexes in about 11 hours, and a ranked query comes back in about 5 seconds.
