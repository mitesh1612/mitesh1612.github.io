import { getCollection, type CollectionEntry } from "astro:content";
import { bookStatuses } from "@/data/books";

type Project = CollectionEntry<"projects">;

export async function getProjects() {
  const projects = await getCollection("projects");
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** "at Microsoft" for job work, "side project" for everything else. */
export function projectOrigin(project: Project) {
  return project.data.org ? `at ${project.data.org}` : "side project";
}

/** Job work and side projects, each in `order`. */
export async function getProjectGroups() {
  const projects = await getProjects();
  return {
    job: projects.filter((project) => project.data.org),
    side: projects.filter((project) => !project.data.org),
  };
}

export async function getFeaturedProjects() {
  return (await getProjects()).filter((project) => project.data.featured);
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
