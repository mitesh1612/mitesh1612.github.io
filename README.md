# mitesh1612.github.io

My personal site, built with [Astro](https://astro.build). The blog lives in a separate repo and is served at [/blog](https://mitesh1612.github.io/blog/).

The design borrows from small music hardware: each section is a "unit" with a model number, a screen, keys and knobs. See [DESIGN.md](DESIGN.md) for the rules and [PRODUCT.md](PRODUCT.md) for what the site is for.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then builds to dist/
```

Pushing to `master` deploys to GitHub Pages (`.github/workflows/deploy.yml`). The site also rebuilds every day, so new blog posts show up on the home page and on `/writing/`. Posts come from the blog's RSS feed at build time; each one links to the full post on the blog.

## Set up GitHub Pages

Do this once. Until then, Pages keeps serving the files in `master` as they are, which won't work for an Astro site.

1. In this repo on GitHub, open **Settings → Pages**.
2. Under **Build and deployment → Source**, pick **GitHub Actions**.
3. Merge to `master`, or run the **Deploy** workflow from the **Actions** tab. The `build` job runs `npm ci` and `npm run build`; `deploy` publishes `dist/`.
4. Open https://mitesh1612.github.io/ once the run is green.

The blog is its own repo with its own Pages setup, so `/blog/` keeps working. To rebuild by hand after a new post, run the **Deploy** workflow.

## Add things

**A game:** add a Markdown file to `src/content/games/`. It gets a case on the shelf shaped like the real one for its platform, and its disc (or Switch cartridge) slides out on hover with the cover printed on it.

```md
---
title: Hades II
platform: switch        # ps5, xbox, switch or pc (see src/data/platforms.ts)
status: playing         # playing, completed, paused or backlog
cover: ./hades-ii.jpg   # box art next to this file (JPG/PNG), or an https URL
coverColor: "#2a1640"   # used when there is no cover
lastPlayed: 2026-12-01
---

Optional: a line about why it stuck with you. Shows under "liner notes" on /games.
```

**A book:** add a Markdown file to `src/content/books/`.

```md
---
title: Designing Data-Intensive Applications
author: Martin Kleppmann
status: reading         # reading, finished or next
pages: 616              # optional, sets the spine thickness
cloth: green            # optional spine color (see src/data/books.ts)
finished: 2026-11-01    # optional, sorts finished books
---
```

**A platform or spine color:** add it to `src/data/platforms.ts` or `src/data/books.ts`, with its colors in `src/styles/tokens.css`.

**A project:** add a Markdown file to `src/content/projects/`. Set `org: Microsoft` (or wherever you built it) for job work; leave `org` out for a side project, and it goes under "side projects" on the Work page. Set `started: "YYYY-MM"`, and `ended: "YYYY-MM"` once it's done; leave `ended` out while it's ongoing. Projects are sorted newest first, and the home page shows the three latest. The fields are defined in `src/content.config.ts`.

**A role:** add it to the top of `src/data/experience.ts`.

**A page:** add a file to `src/pages/`, wrap it in `Base`, and build it from `Unit` sections. Add it to `navItems` in `src/data/site.ts` if it needs a key in the nav.

## Layout

```
src/
  components/   Unit, Screen, Key, Knob, SevenSeg, Led, and the section components
  content/      projects/, games/ and books/ (Markdown)
  data/         site info, nav, experience, platforms, book cloths
  layouts/      Base.astro
  lib/          content helpers and the blog feed reader
  pages/        routes
  scripts/      browser code: shortcuts, sounds, finish and accent preferences
  styles/       tokens.css (all colors and sizes) and global.css
```
