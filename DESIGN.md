# Design

The site is a small product line. Each section is a "unit": an aluminum chassis with a model number, silkscreen labels, screws, and its own screen and controls.

## Finishes

Two finishes, picked by the slide switch (labelled light / dark; defaults to the system setting):

- **Aluminum** (light): warm gray chassis, black ink.
- **Black edition** (dark): graphite chassis, off-white ink.

Screens are always dark OLED panels in both finishes. Identity, counts, and other short instrument readouts use dot-matrix type; longer text uses Archivo for legibility.

## Color

All colors live in `src/styles/tokens.css`. Use the tokens, never raw hex values in components.

- `--accent`: one signal color, picked with the accent knob (orange by default). Used for LEDs, focus rings and screen highlights. Accent-colored text goes only on a dark `Screen`, where every accent passes 4.5:1. On the chassis it fails contrast (orange is about 2.3:1 on aluminum), so chassis text uses `--ink` or `--ink-soft`.
- Keycap colors (`--key-*`): orange, blue, yellow, white, black. Only used on keys and small markers.

## Type

- **Archivo** (variable width): body and headings. Expanded width (`--stretch-wide`) for silkscreen labels; condensed for large display text.
- **Doto** (dot matrix): short readouts only. On screens: names, counts, dates, track numbers. On the chassis: model numbers and serial numbers. Never for paragraphs, post titles or anything longer than a line.

## Components

| Component | Use |
|---|---|
| `Unit` | A section chassis with screws and a nameplate: the title on the left, the model number in a printed box on the right. Pass `bodyHeading` when the visible heading sits in the body instead. |
| `Screen` | Inset OLED panel for short text: names, status, lists. |
| `Key` | Link or button styled as a heavy keycap. Hover half-presses it, a click presses it fully. With `led`, the key gets an LED socket; when it has `aria-current="page"` it stays latched down and the LED lights. |
| `Knob` | Rotary selector built on native radio inputs. Labels sit outside the dial: each label's inner edge is on the radius, which never comes closer than the dial edge plus its ring. Pages set `--knob-radius`, `--knob-size` and, for long labels, `--knob-label`. |
| `SevenSeg` | Numbers on a seven-segment display. |
| `Led` | Status light. |
| `ProjectModule` | A project as a plug-in cartridge: keyed color latch, model tag, where and when it was built, summary, measurements and stack. The large size shows every measurement; the compact size shows the lead one. Projects without measurements put the stack under the summary. |
| `TapeDeck` | The three latest posts as a cassette (SVG at real compact-cassette size) and a track list. The reels turn on hover. The full list is on `/writing/`, also a track list with one link per post. |
| `Shelf` + `ShelfSlot` | Objects standing on full-width ledges. With a filter, the dial, count screen and shelf share one housing; the count follows the filter, totals show only at "all", and an empty filter says how to see more. |
| `GameCase` | The front of a retail case at its real size per platform: plastic rim, the platform's header band (white PS5, black Xbox Series X, red Nintendo Switch), then the box art. The disc or cartridge slides out on hover. |
| `BookSpine` | A book spine-out; thickness from page count and title length. A bookmark marks the current read and a yellow tab marks what's next; neither takes its own slot. |
| `Sequencer` | Career as a step sequencer: a row per role, a column per year. Role details go on the screen, highlights on the chassis below. |
| `SpecPlate` | The footer as the rear plate: a recessed panel with four screws, links, specs and a dot-matrix serial number. |

## Rules

- Long text (case studies, notes, highlights) sits on the plain chassis, not on screens.
- Recessed bays hold controls, cartridges and display objects, not prose.
- On the home unit, the screen holds the name, role and status line. The introduction and shortcut keys come before the activity and preference panel in reading order.
- Work comes first: the home page leads with the newest project as a large cartridge.
- Every control is a real `button`, `a` or `input`, reachable by keyboard. Filters and preferences that need JavaScript are hidden without it; content stays visible.
- Layouts hold from 320px up with no sideways scrolling.
- Motion: the home screen's signal trace draws in once. Everything else is small and respects `prefers-reduced-motion`.
- Sounds are off by default.
