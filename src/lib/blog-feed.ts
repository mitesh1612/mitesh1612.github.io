import { XMLParser } from "fast-xml-parser";
import { site } from "@/data/site";

export type BlogPost = {
  title: string;
  url: string;
  date: Date;
  description: string;
};

/** Used when the feed can't be reached at build time, so the build never fails on it. */
const fallbackPosts: BlogPost[] = [
  {
    title: "Testing AI Agents: Because 'It Works on My Prompt' Is Not a Test Strategy",
    url: "https://mitesh1612.github.io/blog/posts/testing-ai-agents",
    date: new Date("2026-05-26"),
    description: "A practical guide to testing AI agents before production.",
  },
  {
    title: "Metrics: Because 'It Feels Slow' Isn't an SLO",
    url: "https://mitesh1612.github.io/blog/posts/observability-02-metrics",
    date: new Date("2026-05-05"),
    description: "RED and USE methods and picking metrics that actually matter.",
  },
  {
    title: "Your Logs Are Lying to You",
    url: "https://mitesh1612.github.io/blog/posts/observability-01-logs",
    date: new Date("2026-04-29"),
    description: "Structured logging done right for backend engineers.",
  },
];

type RssItem = {
  title?: string;
  link?: string;
  pubDate?: string;
  description?: string;
};

function toPost(item: RssItem): BlogPost | undefined {
  const date = new Date(item.pubDate ?? "");
  if (!item.title || !item.link || Number.isNaN(date.getTime())) return undefined;
  return {
    title: String(item.title),
    url: item.link,
    date,
    description: String(item.description ?? ""),
  };
}

/** Latest blog posts, newest first. The feed is fetched once per build and shared by every page. */
let feed: Promise<BlogPost[]> | undefined;

export async function getLatestPosts(limit = 5): Promise<BlogPost[]> {
  feed ??= loadFeed();
  return (await feed).slice(0, limit);
}

async function loadFeed(): Promise<BlogPost[]> {
  try {
    const response = await fetch(site.blogFeedUrl, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`Feed returned ${response.status}`);

    const xml = await response.text();
    const parsed = new XMLParser().parse(xml);
    const rawItems: RssItem | RssItem[] = parsed?.rss?.channel?.item ?? [];
    const items = Array.isArray(rawItems) ? rawItems : [rawItems];

    const posts = items
      .map(toPost)
      .filter((post): post is BlogPost => post !== undefined)
      .sort((a, b) => b.date.getTime() - a.date.getTime());

    if (posts.length === 0) throw new Error("Feed had no readable posts");
    return posts;
  } catch (error) {
    console.warn(`[blog-feed] Using fallback posts: ${(error as Error).message}`);
    return fallbackPosts;
  }
}
