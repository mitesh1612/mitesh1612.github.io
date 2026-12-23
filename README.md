# mitesh1612.github.io

My personal site, built with [Astro](https://astro.build). The blog lives in a separate repo and is served at [/blog](https://mitesh1612.github.io/blog/).

The design borrows from small music hardware: each section is a "unit" with a model number, a screen, keys and knobs. See [DESIGN.md](DESIGN.md) for the rules and [PRODUCT.md](PRODUCT.md) for what the site is for.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then builds to dist/
```

Pushing to `master` deploys to GitHub Pages (`.github/workflows/deploy.yml`). The site also rebuilds every day so new blog posts show up on the home page. In the repo settings, Pages must use **GitHub Actions** as its source.

## Add things

**A game:** add a Markdown file to `src/content/games/`.

```md
---
title: Hades II
platform: switch        # ps5, xbox, switch or pc (see src/data/platforms.ts)
status: playing         # playing, completed, paused or backlog
coverColor: "#2a1640"   # background of the printed cover
lastPlayed: 2026-12-01
# cover: ./hades-ii.jpg  # optional box art next to this file
---

One or two lines about why it stuck with you.
```

**A project:** add a Markdown file to `src/content/projects/`. Set `featured: true` to show it on the home page, and `order` to sort it. The fields are defined in `src/content.config.ts`.

**A role:** add it to the top of `src/data/experience.ts`.

**A page:** add a file to `src/pages/`, wrap it in `Base`, and build it from `Unit` sections. Add it to `navItems` in `src/data/site.ts` if it needs a key in the nav.

## Layout

```
src/
  components/   Unit, Screen, Key, Knob, SevenSeg, Led, and the section components
  content/      projects/ and games/ (Markdown)
  data/         site info, nav, experience, platforms
  layouts/      Base.astro
  lib/          content helpers and the blog feed reader
  pages/        routes
  scripts/      browser code: shortcuts, sounds, finish and accent preferences
  styles/       tokens.css (all colors and sizes) and global.css
```
