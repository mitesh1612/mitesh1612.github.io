/**
 * Finish (light/dark) and accent preferences, stored when possible and
 * applied as data attributes on <html>. Base.astro applies the stored
 * values before first paint with a small inline copy of this logic.
 */
import { writeSetting } from "./storage";

export const finishes = ["aluminum", "black"] as const;
export type Finish = (typeof finishes)[number];

export const accents = ["orange", "blue", "green", "yellow"] as const;
export type Accent = (typeof accents)[number];

export function getFinish(): Finish {
  return document.documentElement.dataset.finish === "black" ? "black" : "aluminum";
}

export function setFinish(finish: Finish): void {
  document.documentElement.dataset.finish = finish;
  writeSetting("finish", finish);
}

export function isAccent(value: string): value is Accent {
  return (accents as readonly string[]).includes(value);
}

export function getAccent(): Accent {
  const accent = document.documentElement.dataset.accent ?? "";
  return isAccent(accent) ? accent : "orange";
}

export function setAccent(accent: Accent): void {
  document.documentElement.dataset.accent = accent;
  writeSetting("accent", accent);
}
