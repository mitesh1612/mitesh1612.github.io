/** Text for a shelf's count screen. Used at build time and in the browser. */
export type ShelfNoun = { one: string; many: string };

export function shelfCountMessage(count: number, noun: ShelfNoun, filterLabel?: string): string {
  const what = count === 1 ? noun.one : noun.many;
  if (filterLabel) return count === 0 ? `No ${noun.many} · ${filterLabel}` : `${count} ${what} · ${filterLabel}`;
  return count === 0 ? `No ${noun.many} yet` : `${count} ${what} on the shelf`;
}
