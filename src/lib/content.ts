import { getCollection, type CollectionEntry } from "astro:content";
import { bookStatuses } from "@/data/books";

type Project = CollectionEntry<"projects">;

/** Ongoing projects sort as if they ended today, so they come first. */
const ONGOING = "9999-12";

/** Newest first: by end month (ongoing first), then by start month. */
export async function getProjects() {
  const projects = await getCollection("projects");
  return projects.sort(
    (a, b) =>
      (b.data.ended ?? ONGOING).localeCompare(a.data.ended ?? ONGOING) ||
      b.data.started.localeCompare(a.data.started),
  );
}

/** The most recent projects, job and side together, for the home page. */
export async function getLatestProjects(count: number) {
  return (await getProjects()).slice(0, count);
}

const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const formatMonth = (value: string) => monthFormat.format(new Date(`${value}-01T00:00:00Z`));

/** "Jun 2025 – now", "Aug 2024 – May 2025", or "Mar 2024" when it started and ended in the same month. */
export function projectTimeframe(project: Project) {
  const { started, ended } = project.data;
  if (ended === started) return formatMonth(started);
  return `${formatMonth(started)} – ${ended ? formatMonth(ended) : "now"}`;
}

/** "at Microsoft" for job work, "side project" for everything else. */
export function projectOrigin(project: Project) {
  return project.data.org ? `at ${project.data.org}` : "side project";
}

/** Job work and side projects, each newest first. */
export async function getProjectGroups() {
  const projects = await getProjects();
  return {
    job: projects.filter((project) => project.data.org),
    side: projects.filter((project) => !project.data.org),
  };
}

/** Games being played now come first, then the most recently played. Undated games go last. */
export async function getGames() {
  const games = await getCollection("games");
  const playedAt = (game: (typeof games)[number]) => game.data.lastPlayed?.getTime() ?? 0;
  return games.sort((a, b) => {
    const playingFirst = Number(b.data.status === "playing") - Number(a.data.status === "playing");
    return playingFirst || playedAt(b) - playedAt(a);
  });
}

/** Grouped by status (reading, finished, next), newest finished first, then by title. */
export async function getBooks() {
  const books = await getCollection("books");
  const finishedAt = (book: (typeof books)[number]) => book.data.finished?.getTime() ?? 0;
  return books.sort(
    (a, b) =>
      bookStatuses.indexOf(a.data.status) - bookStatuses.indexOf(b.data.status) ||
      finishedAt(b) - finishedAt(a) ||
      a.data.title.localeCompare(b.data.title),
  );
}
