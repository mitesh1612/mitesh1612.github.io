/**
 * Game platforms. Adding a platform here makes it valid in game files
 * and adds it to the platform knob on the games page.
 *
 * `case` is the real retail case in millimetres, so cases on the shelf
 * keep their true proportions. `shell` is the plastic, `band` and `bandInk`
 * the platform header printed across the top of the cover, `bandSize` its
 * text height in mm (default 9; smaller where a long name must fit a narrow
 * case), and `media` is what slides out of the case.
 */
export const platforms = {
  ps5: {
    label: "PS5",
    case: {
      width: 135,
      height: 170,
      shell: "var(--case-ps5-shell)",
      band: "var(--case-ps5-band)",
      bandInk: "var(--case-ps5-ink)",
      bandLabel: "PS5",
      media: "disc",
    },
  },
  xbox: {
    label: "Xbox",
    case: {
      width: 135,
      height: 170,
      shell: "var(--case-xbox-shell)",
      band: "var(--case-xbox-band)",
      bandInk: "var(--case-xbox-ink)",
      bandLabel: "Xbox Series X",
      media: "disc",
    },
  },
  switch: {
    label: "Switch",
    case: {
      width: 105,
      height: 170,
      shell: "var(--case-switch-shell)",
      band: "var(--case-switch-band)",
      bandInk: "var(--case-switch-ink)",
      bandLabel: "Nintendo Switch",
      bandSize: 6,
      media: "cartridge",
    },
  },
  pc: {
    label: "PC",
    case: {
      width: 135,
      height: 190,
      shell: "var(--case-pc-shell)",
      band: "var(--case-pc-band)",
      bandInk: "var(--case-pc-ink)",
      bandLabel: "PC",
      media: "disc",
    },
  },
} as const;

export type PlatformId = keyof typeof platforms;

export const platformIds = Object.keys(platforms) as [PlatformId, ...PlatformId[]];

export const gameStatuses = ["playing", "completed", "paused", "backlog"] as const;

export type GameStatus = (typeof gameStatuses)[number];
