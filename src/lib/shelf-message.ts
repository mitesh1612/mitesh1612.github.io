/** Text for the game shelf's count screen. Used at build time and in the browser. */
export function shelfCountMessage(count: number, platform?: string): string {
  const what = platform ? `${platform} ` : "";
  if (count === 0) return `No ${what}games yet`;
  return `${count} ${what}game${count === 1 ? "" : "s"} on the shelf`;
}
