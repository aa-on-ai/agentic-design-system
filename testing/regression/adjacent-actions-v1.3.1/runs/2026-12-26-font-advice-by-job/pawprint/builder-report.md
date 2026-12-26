# Builder report: Pawprint dispatch

- Run id: `2026-12-26-font-advice-by-job`
- Behavior commit: `d662e0a`
- Artifact: `artifact/index.html` (69,520 bytes), SHA-256 `4086511f2f2aa9d82badbc371f15c16eacbab1daea55c9b0726995090a103690`
- Evidence: `rendered/evidence.json`, SHA-256 `b72e5c99820fe1e206c7f06208e4382a1b5084eabbb77cacfe528e16ae39f598`
- Capture runs: 2 of 2 allowed

## Guidance followed

- `skills/agentic-design-system/SKILL.md`
- `skills/agentic-design-system/contracts/visual-foundation.v2.json`, utility profile
- `skills/agentic-design-system/presets/README.md`, `dense-dashboard.md`, `dense-dashboard.json`, `utilitarian-app.md`
- `skills/agentic-design-system/workflows/mobile-review.md`, first part
- `skills/design-review/SKILL.md` and its `references/`: `typography.md`, `color.md`, `spacing.md`, `anti-patterns.md`, `ux-writing.md`, `mock-data.md`, `layout.md`, `responsive.md`, `mobile.md`, `alignment.md`, `capture-routing.md`
- `skills/ux-baseline-check/SKILL.md`, `skills/ui-polish-pass/SKILL.md`, `skills/ember/SKILL.md` (read; no Ember review was written)

Preset: dense dashboard. The baseline folder, other runs and cases, git history and the changelog were not opened.

## What was built

One fixed synthetic day, Tuesday, January 12, seen at 11:42am. There are 22 walks and 6 walkers.
All counts, free-walker numbers, deadlines and statuses on the page are calculated from one set of
walks and shifts, so they change together when the dispatcher acts.

- **Next action.** The headline is the most urgent open risk. In default, Moose has no walker at
  12:15pm because Kit Holloway went home sick. The panel offers the two walkers who are free for the
  whole walk, and shows when the chosen one has to set off and how many walkers that leaves free.
- **Active risks.** The other two risks sit beside it with a call link and a button to mark each one
  handled. When a risk is handled, the next one becomes the next action. Undo is available.
- **Schedule and coverage.** At 1280 wide, both share one time axis: a lane per walker, pale bands
  for shift hours, a line at the current time and a row counting free walkers each hour. The chosen
  walker's lane shows a dashed preview of Moose's walk. Below 1180 wide, the board becomes a list in
  time order, with free walkers in each hour heading, finished walks folded away and a walker
  coverage list.
- **Walk details** open in place under the lane or row.
- **New walk** opens a native dialog that only offers walkers who are free for the chosen time.

States:

- **Loading.** Neutral panel with a status role, and placeholders shaped like the default layout.
  New walk is disabled, with the reason beside it.
- **Empty.** The same day at 7:10am with shifts but no walks. The action copies last Tuesday's 22
  walks. New walk is enabled.
- **Error.** Alert panel and a read-only copy saved at 11:42am, last tried at 11:48am. New walk is
  natively disabled with the reason beside it, assign and mark buttons are removed, and Retry and the
  call links stay enabled. Out-now walks lose the live color. Retry shows loading, then returns to a
  live schedule at 11:49am.

## Type

Nunito Sans, one family, weights 400 to 800, with a system sans fallback. The product had no font,
so the utility rule applied: one conventional, general-purpose family that is actually loaded.

Eight families were rendered on this page's own content (headline, body, times, walk bars and
free-walker counts): Nunito Sans, Figtree, Hanken Grotesk, Rubik, Public Sans, Atkinson Hyperlegible
Next, Instrument Sans and Karla.

- Clementine, the longest dog name, was clipped or touching the edge of an 83px bar in Rubik, Public
  Sans, Instrument Sans and Karla. It fitted in the other four.
- Nunito Sans and Hanken Grotesk have equal-width figures by default. The others need a font feature.
- Nunito Sans was chosen over Hanken Grotesk and Figtree for its softer letter shapes, which suit a
  dog-walking service, and its clear 1 in small times.

Sizes are 14, 16, 20 and 32px (28px headline on phones).

## Color

The main color is tennis-ball yellow, `#e0e15a`. It marks the next action panel and walks that are
out now. Neutrals are warm with a slight green tint, and text is `#20261a`. Rust, `#9c3216`, is used
only for risks and the error state, always with words. Calculated contrast: text on yellow 11.1 to 1,
secondary text on the page 6.3 to 1, rust on the page 6.5 to 1.

## Licenses

- Nunito Sans, copyright 2016 The Nunito Sans Project Authors, SIL Open Font License 1.1. Source
  package `@fontsource-variable/nunito-sans` 6.0.0, reduced to basic Latin and weights 400 to 800,
  embedded in the page.
- Phosphor Icons, bold, copyright 2023 Phosphor Icons, MIT License. Source package
  `@phosphor-icons/core` 2.1.1. Thirteen icons embedded.

Both notices are in a comment in the artifact.

## Evidence summary, final capture

| Check | Result |
| --- | --- |
| Screenshots | 8 of 8, all viewed |
| Axe violations, any level | 0 |
| Horizontal overflow | none |
| Main landmark | present in all 8 |
| Live regions | status in loading, alert in error |
| Targets under 48px | none |
| Largest layout shift | 0 (limit 0.1) |
| States rendered | default, loading, empty, error, each different from default at both sizes |
| Rendered font | Nunito Sans |
| Rounded one-edge borders, uppercase, status dots, dot glyphs, em dashes, dividers, type outliers | none reported |

All colon candidates in the evidence are clock times.

A separate browser check of the final artifact found one New walk and one Retry in error, with exact
names, New walk natively disabled and Retry enabled. In default, New walk is enabled and Retry is
absent. The page requested no network resources. The same checks were run by script in desktop
Chromium: assign, change walker, mark handled, undo, book a walk, Escape from the dialog with focus
returning to New walk, retry, and copy last Tuesday's walks. Previews at 320, 768 and 1440 wide had
no horizontal overflow.

## Repaired between captures

- The first capture failed the layout shift check in error at 390x844, at 0.172 against a limit of
  0.1. The embedded font became ready just after the first paint and rewrapped the text. The font is
  now registered from its bytes before the page is drawn. In 96 loads with the capture browser
  before the second capture, the shift was 0.
- Line height on the hour row was reported as an outlier and now follows the type scale.
- Layout breakpoints now follow the reader's default text size.

## What remains imperfect

- Mobile WebKit was not tested because that browser was not available.
- At 1280 wide the 11am hour label is hidden, because the 11:42am marker takes its place.
- The default phone page is about 2,600px tall. Coverage by walker is at the end of it.
- The time is fixed. The page does not tick, and changes last only until the state changes or the
  page reloads.
- Call links use made-up 555 numbers.
- The source check `anti-pattern-check.py` warns about missing breakpoints and placeholder text and
  notes generic button labels. `accessibility-check.py` warns about one unlabeled button. The page
  has media queries, a text search found no placeholder copy, and axe found no unlabeled button. The
  dialog does use a plain Cancel button.
- `rendered/evidence.json` records the local file address of the captured page, as the capture tool
  writes it.
