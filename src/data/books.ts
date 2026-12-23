/**
 * Bookshelf settings. Adding a cloth here makes it valid in book files.
 */
export const cloths = {
  orange: { cloth: "var(--cloth-orange)", ink: "var(--cloth-ink-dark)" },
  blue: { cloth: "var(--cloth-blue)", ink: "var(--cloth-ink-light)" },
  yellow: { cloth: "var(--cloth-yellow)", ink: "var(--cloth-ink-dark)" },
  cream: { cloth: "var(--cloth-cream)", ink: "var(--cloth-ink-dark)" },
  black: { cloth: "var(--cloth-black)", ink: "var(--cloth-ink-light)" },
  green: { cloth: "var(--cloth-green)", ink: "var(--cloth-ink-light)" },
  red: { cloth: "var(--cloth-red)", ink: "var(--cloth-ink-light)" },
  grey: { cloth: "var(--cloth-grey)", ink: "var(--cloth-ink-dark)" },
} as const;

export type ClothId = keyof typeof cloths;

export const clothIds = Object.keys(cloths) as [ClothId, ...ClothId[]];

/** In shelf order: what I'm reading, then what I finished, then what's next. */
export const bookStatuses = ["reading", "finished", "next"] as const;

export type BookStatus = (typeof bookStatuses)[number];

export const bookStatusLabels: Record<BookStatus, string> = {
  reading: "reading",
  finished: "finished",
  next: "up next",
};

/** Small stable hash, so a book without a cloth always gets the same one. */
export function hashString(text: string): number {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash;
}
