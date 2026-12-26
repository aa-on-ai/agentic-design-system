# Builder report: Pawprint dispatch dashboard

- Run id: `2026-12-26-font-and-color-guidance`
- Behavior commit: `ff6871f`
- Case folder: `testing/regression/adjacent-actions-v1.3.1/runs/2026-12-26-font-and-color-guidance/pawprint`
- Artifact: `artifact/index.html`, 90,158 bytes, SHA-256 `27b6b7df7c9c2f2aafd596edf5c9a4c9a35b3abc04b8d3438f3a4d752bc24cc7`
- Evidence: `rendered/evidence.json`, SHA-256 `78a7a177df6cad8f3125571e1bed52a06330b36200aba639fcad91514e9cc78e`
- Captures run: 2 (first capture, one repair, second capture)

This was a fresh build. The baseline folder, the other cases and runs, git history and the changelog
were not opened.

## Guidance followed

Entry point `skills/agentic-design-system/SKILL.md`, then the files it routes to:

- `skills/agentic-design-system/contracts/visual-foundation.v2.json`, `utility` profile
- `skills/agentic-design-system/presets/README.md`, `presets/dense-dashboard.md` and `.json` (the
  preset used), and `presets/utilitarian-app.md` (read, not used)
- `skills/agentic-design-system/routing/ROUTING.md` and part of `workflows/mobile-review.md`
- `skills/design-review/SKILL.md` and its references: typography, color, spacing, layout, alignment,
  anti-patterns, responsive, mobile, mock-data, ux-writing, motion (in part) and capture-routing
- `skills/ux-baseline-check/SKILL.md`, `skills/ui-polish-pass/SKILL.md`
- `skills/ember/SKILL.md` and `skills/ember/references/first-use.md`

Creative and motion skills were not loaded. The preset skips them and the outcome does not ask for them.

## What was built

One time-based structure carries all four parts of the outcome.

- **Next action.** The largest element. It states the most pressing risk, why it matters and the
  button that settles it. In default, Biscuit and Olive have no walker at 12:30 because Priya went
  home sick, and Theo is the only walker free then.
- **Active risks.** The remaining risks sit beside it as plain rows with one action each. Settling
  the next action promotes the next risk into the large panel.
- **Schedule and coverage.** From 1200px wide, one lane per walker on a 10 am to 4 pm clock. Walk
  length is bar width, gaps are free time, hatching is time a walker is not available, and a row
  underneath counts free walkers per half hour. Below 1200px the same list items reflow into a single
  list in time order with a "Now" marker, finished walks folded behind a button, and a walkers list
  showing each person's next free window.
- **Walk details.** Every walk opens in place to show address, route and dog notes, plus a call link
  when the walk has a walker. Focus stays on the walk and Escape closes it.

There are no stat cards, nested cards, tables or sidebar.

Working actions are assign, mark a dog home, send a door code, copy last Saturday, book a new walk,
undo and retry. The new walk form only offers walkers who are free for the chosen time. All data is
synthetic and held in memory, and the clock is fixed per state.

### States

| State | What shows | New walk | Retry |
|---|---|---|---|
| default | 11:40 am, 18 walks, 3 risks | enabled | not present |
| loading | Status region, walkers and shifts already in, skeletons for walks and risks | disabled, reason in the status text | not present |
| empty | 7:10 am, no walks, five open lanes, "Copy last Saturday" | enabled | not present |
| error | Alert region, last saved copy from 11:38, schedule read only | natively disabled, reason in the alert text | enabled |

In error the other changing actions agree with the restriction. "Assign Theo" is natively disabled,
"Send code to Noor" becomes "Call Noor", and the call links stay enabled.

### Type

Rubik, one variable file (Latin subset, about 34 KB) embedded in the page, with a system fallback.
The preset asks a new product to choose one conventional general-purpose family and actually load it.
Five families were rendered side by side with the product's own words and times: Rubik, Figtree,
Nunito Sans, Work Sans and Hanken Grotesk. All five had equal-width figures. Rubik was chosen for its
sturdy bold weight at 14px inside the schedule bars and its slightly softened corners, which suit a
dog-walking service. There are four sizes: 14, 16, 20 and a display size of 32 (26 below 1200px).

### Color

One color, a tennis-ball yellow (`#e0e058`), on neutrals tinted toward it. The color reference asks a
new product with no brand to choose one color that fits what the product is and give it one or two
large, meaningful places. The two places are the next action panel and the walks that are out now,
and in both the color means "now". In error the page no longer knows what is happening now, so the
yellow is removed and the outage message takes the heaviest fill in the neutral ink. No separate red
or green was added. Every status also has words, and late, uncovered and door-code walks have an icon.

Calculated contrast: ink on yellow 10.9, secondary text on the page background 6.4, disabled text on
its fill 5.7, control borders 3.5 or higher.

### Icons

Phosphor (MIT), embedded as inline symbols. License notices for the font and icons are in an HTML comment.

## Evidence summary (second capture)

- 8 snapshots: default, loading, empty and error at 390x844 and 1280x800
- Axe violations: 0 of any severity
- Horizontal overflow: none
- Main landmark failures: none. Live region failures: none
- Touch targets under 44px: none. Under 48px: none
- Layout shift: maximum 0.00008 against a limit of 0.1
- States rendered: all four, with a different render signature for each state at each size
- Report-only measurements: no findings for one-edge borders, one-edge shadows, forced uppercase,
  typography, symbol-only controls, status dots, dot glyphs, colons or em dashes. Divider count 0
- Modal receipt: not required, no modal surfaces

All eight images were opened after each capture.

Additional checks outside the capture:

- "New walk" is found once by exact accessible name in all states at both sizes, and "Retry" once in
  error only. Enabled and disabled states match the table above.
- The scripted actions ran at both sizes with no page errors and no network requests: assign, undo,
  mark home, send code, book, cancel with Escape, open and close details, retry, copy.
- Widths of 320, 375, 768, 1080, 1440 and 1800 in all four states, plus the open form and open
  details, had no horizontal overflow and no axe violations. These ran on the build that became the
  final artifact.
- Source checks: accessibility and state checks passed. The anti-pattern check raised two warnings
  and one note. "No responsive breakpoints" looks for utility-class prefixes, and this page uses
  media queries. "Placeholder text" matched letters inside the encoded font. "Generic button label"
  includes the Cancel button in the booking form.

## Repaired between captures

The first capture passed every gate. These were found by looking at the images:

- A "Now 11:40" marker meant for the phone list also appeared in the desktop walker column.
- Hour labels wrapped onto two lines.
- Lanes with no walks collapsed to a shorter height.
- The time text in the empty panel wrapped against the headline.
- The loading panel was shorter than the loaded one on desktop.
- The phone loading schedule was a solid block of 16 grey bars. It now follows the row layout with 8 rows.
- Marcus read as late back and free at the same time.
- Some wording was awkward or broke badly on narrow widths.
- Rows in the phone list were 4px apart and are now 8px apart.

Checking the repair before the second capture led to two more changes: the lane layout now starts at
1200px instead of 1080px, because 30-minute bars were too narrow for their text, and the phone
skeleton lost a leftover gap. One bug was fixed before the first capture: the confirmation after
Retry was being cleared.

## What remains imperfect

- The hatching has no visible key. Its meaning comes from the lane it sits in.
- The empty summary says five walkers are on shift from 10:00, but Dana starts at 10:30. The lane and
  the walkers list show the correct time.
- In the free-walkers count and the booking form, Marcus counts as free from 11:35 although that
  walk is still running late.
- On a phone, the loading panel is shorter than the loaded one, so content below it moves when
  loading finishes. The capture does not measure that transition.
- At 1280x800 the error state is 886px tall, so the last lane and the free-walkers row need a scroll.
- Only Chromium was tested. WebKit, real devices and screen readers were not.
- `setup-capture.mjs --check` reported the Chromium binary as missing, because the installed browser
  is a different revision from the one the package expects. The capture ran with
  `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` pointing to the installed browser.
- `rendered/evidence.json` and `rendered/modal-interaction-receipt.json` record the page address
  exactly as the capture script received it, which includes a machine-local path. They were not edited.
