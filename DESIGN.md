# Design

The site is a small product line. Each section is a "unit": an aluminum chassis with a model number, silkscreen labels, screws, and its own screen and controls.

## Finishes

Two finishes, picked by the slide switch (labelled light / dark; defaults to the system setting):

- **Aluminum** (light): warm gray chassis, black ink.
- **Black edition** (dark): graphite chassis, off-white ink.

Screens are always dark OLED panels with dot-matrix type in both finishes.

## Color

All colors live in `src/styles/tokens.css`. Use the tokens, never raw hex values in components.

- `--accent`: one signal color, picked with the accent knob (orange by default). Used for LEDs, focus rings and screen highlights. Accent-colored text goes only on a dark `Screen`, where every accent passes 4.5:1. On the chassis it fails contrast (orange is about 2.3:1 on aluminum), so chassis text uses `--ink` or `--ink-soft`.
- Keycap colors (`--key-*`): orange, blue, yellow, white, black. Only used on keys and small markers.

## Type

- **Archivo** (variable width): body and headings. Expanded width (`--stretch-wide`) for silkscreen labels; condensed for large display text.
- **Doto** (dot matrix): only inside screens, seven-segment-style labels and serial numbers. Never for paragraphs.

## Components

| Component | Use |
|---|---|
| `Unit` | A section chassis. Takes a model number and name. |
| `Screen` | Inset OLED panel for short text: names, status, lists. |
| `Key` | Link or button styled as a heavy keycap. Hover half-presses it, a click presses it fully. With `led`, the key gets an LED socket; when it has `aria-current="page"` it stays latched down and the LED lights. |
| `Knob` | Rotary selector built on native radio inputs. |
| `SevenSeg` | Numbers on a seven-segment display. |
| `Led` | Status light. |
| `Shelf` + `ShelfSlot` | Objects standing on full-width ledges, with an optional filter knob. Used by the game case and the bookshelf. |
| `GameCase` | The front of a retail case at its real size per platform: plastic rim, the platform's header band (white PS5, black Xbox Series X, red Nintendo Switch), then the box art. The disc or cartridge slides out on hover. |
| `TapeDeck` | The three latest posts as a cassette (SVG at real compact-cassette size) and a track list. The reels turn on hover. The full list with descriptions is on `/writing/`. |
| `BookSpine` | A book spine-out; thickness from page count and title length. |

## Rules

- Long text (case studies, notes) sits on the plain chassis, not on screens.
- Every control is a real `button`, `a` or `input`, reachable by keyboard.
- Motion: the screen boot on the home page is the one authored moment. Everything else is small and respects `prefers-reduced-motion`.
- Sounds are off by default.
