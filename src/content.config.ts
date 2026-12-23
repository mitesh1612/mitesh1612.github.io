import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { gameStatuses, platformIds } from "./data/platforms";
import { bookStatuses, clothIds } from "./data/books";

const keyColor = z.enum(["orange", "blue", "yellow", "white", "black"]);

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    /** Short model tag printed on the module, e.g. "PW–MCP". */
    model: z.string().max(8),
    summary: z.string(),
    /** Company the project was built at, e.g. "Microsoft". Leave it out for side projects. */
    org: z.string().optional(),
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
      /**
       * Box art: a file next to the Markdown file (preferred, it gets optimized)
       * or an https URL. Without it the case gets a printed title cover.
       */
      cover: z
        .preprocess((value, ctx) => {
          // image() accepts any string, so catch non-https URLs before it does.
          if (typeof value === "string" && value.includes("://") && !value.startsWith("https://")) {
            ctx.addIssue({ code: "custom", message: "Use a local file or an https URL", input: value });
          }
          return value;
        }, z.union([z.url({ protocol: /^https$/ }), image()]))
        .optional(),
      /** Background of the printed title cover and the disc label when there is no box art. */
      coverColor: z.string().default("#1d1d1d"),
      /** Optional; games without it sort last. */
      lastPlayed: z.date().optional(),
    }),
});

const books = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/books" }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    status: z.enum(bookStatuses),
    /** Spine color. Without it the book gets one picked from its title. */
    cloth: z.enum(clothIds).optional(),
    /** Sets the spine thickness. */
    pages: z.number().int().positive().default(300),
    /** Optional; finished books without it sort last. */
    finished: z.date().optional(),
  }),
});

export const collections = { projects, games, books };
