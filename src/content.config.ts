import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { gameStatuses, platformIds } from "./data/platforms";

const keyColor = z.enum(["orange", "blue", "yellow", "white", "black"]);

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    /** Short model tag printed on the module, e.g. "PW–MCP". */
    model: z.string().max(8),
    summary: z.string(),
    stack: z.array(z.string()).default([]),
    /** Up to three numbers shown on seven-segment displays. Digits, dots and dashes only. */
    stats: z
      .array(
        z.object({
          value: z.string().regex(/^[0-9.\-]+$/),
          unit: z.string().optional(),
          label: z.string(),
        }),
      )
      .max(3)
      .default([]),
    links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    color: keyColor.default("orange"),
    featured: z.boolean().default(false),
    /** Lower numbers come first. */
    order: z.number().default(100),
  }),
});

const games = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/games" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      platform: z.enum(platformIds),
      status: z.enum(gameStatuses),
      /** Optional box art. Without it the case gets a printed title cover. */
      cover: image().optional(),
      /** Cover color for the printed title cover. */
      coverColor: z.string().default("#1d1d1d"),
      /** Optional; games without it sort last. */
      lastPlayed: z.date().optional(),
    }),
});

export const collections = { projects, games };
