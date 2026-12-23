/**
 * Game platforms. Adding a platform here makes it valid in game files
 * and adds it to the platform knob on the games page.
 */
export const platforms = {
  ps5: { label: "PS5", band: "var(--platform-ps5)" },
  xbox: { label: "Xbox", band: "var(--platform-xbox)" },
  switch: { label: "Switch", band: "var(--platform-switch)" },
  pc: { label: "PC", band: "var(--platform-pc)" },
} as const;

export type PlatformId = keyof typeof platforms;

export const platformIds = Object.keys(platforms) as [PlatformId, ...PlatformId[]];

export const gameStatuses = ["playing", "completed", "paused", "backlog"] as const;

export type GameStatus = (typeof gameStatuses)[number];
