import { getCollection } from "astro:content";

export async function getProjects() {
  const projects = await getCollection("projects");
  return projects.sort((a, b) => a.data.order - b.data.order);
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
