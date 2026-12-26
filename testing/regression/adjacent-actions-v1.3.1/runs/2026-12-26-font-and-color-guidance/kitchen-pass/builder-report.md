# Builder report: Kitchen service pass

- **run id:** `2026-12-26-font-and-color-guidance`
- **behavior commit:** `ff6871f`
- **artifact:** `artifact/index.html`
- **artifact SHA-256:** `253c894b4efbf6e66c4c336cb59bafb40cfb4704228bce44454b50945551f235`
- **evidence:** `rendered/evidence.json`
- **evidence SHA-256:** `82e9108920970395754f726dbbb5aa922d6a20732011e555e0c30490759bd859`
- **captures used:** 2 of 2

Paths starting with `artifact/` or `rendered/` are relative to this case folder. All others are
relative to the repository root.

## Sources

Case inputs: this folder's `outcome.md`, `testing/regression/adjacent-actions-v1.3.1/contract.md`,
and the `kitchen-pass` entry in `testing/regression/adjacent-actions-v1.3.1/suite.json`. The baseline
folder, other runs, git history and the changelog were not opened. There is no `DESIGN.md` in the
repository root and no existing product code, brand or font for this case.

Guidance read and applied:

- `skills/agentic-design-system/SKILL.md`, `skills/agentic-design-system/contracts/visual-foundation.v2.json`
  (`utility` profile), `skills/agentic-design-system/routing/ROUTING.md`
- `skills/agentic-design-system/presets/README.md`, `utilitarian-app.md` and `dense-dashboard.md` in the
  same folder. `utilitarian-app` was used.
- `skills/design-review/SKILL.md` and, in its `references/` folder, `typography.md`, `color.md`,
  `spacing.md`, `layout.md`, `alignment.md`, `anti-patterns.md`, `responsive.md`, `mobile.md`,
  `ux-writing.md`, `mock-data.md`, `motion.md`, `capture-routing.md`
- `skills/ux-baseline-check/SKILL.md`, `skills/ui-polish-pass/SKILL.md`
- `skills/ember/SKILL.md` and `skills/ember/references/first-use.md` were read. No Ember review was
  written.

## What was built

A light, single-page service pass for a fictional restaurant, Fennel Street, during Saturday dinner.

- **Spine.** Time is the left column on every band: the clock, the next due time, each table in the
  firing order, and hold duration. Work sits in the middle column. Actions and stations sit on the right
  at 1152px and wider, and below on narrower screens.
- **Next course.** One full-width band names the table, dish, course number, guests, last clear time and
  dietary note, with `Fire next course` and `Call station` beside it. A line under each button says what
  it does or why it is locked.
- **Below the band.** Three upcoming tables with station readiness, two held tables with the reason and
  what the hold does to the food, and five stations with cook, readiness and current work. These are
  rows, not metric cards or a table element. There is no sidebar.
- **Course run.** Eight steps show how far each table is. The same fact is written as "Course 5 of 8".

### States

| State | Band | `Fire next course` | `Call station` | Other |
|---|---|---|---|---|
| default | saffron, "Next, clear to fire" | enabled | enabled | release buttons enabled |
| loading | steel, "Getting orders", placeholder shapes | natively disabled | enabled | `aria-busy` on main, status region |
| empty | pale saffron, "No tables seated" | natively disabled | enabled | first bookings listed by time |
| error | dark, "Next, not confirmed", red alert strip above | natively disabled | enabled | both release buttons natively disabled, `Reconnect feed` offered |

In error, `Call station` takes the solid button style and `Fire next course` becomes a dashed outline
with a lock icon. Order, hold and station details are marked "As of 19:38", "Planned", "Not confirmed"
or "Was ready".

### Behavior

- Firing moves to the next table, marks the lead station as cooking, and offers `Undo`. The next fire
  stays locked until every station it needs is ready, with the time it opens.
- Releasing a hold returns that table to the firing order and offers `Undo`.
- `Call station` opens a list of five stations inline, then shows ringing, picked up and `End call`. It
  works in every state, and an open call continues if the feed drops.
- `Reconnect feed` goes through loading and returns to default. It always succeeds, because the feed is
  simulated.
- State comes from the URL hash and follows `hashchange`. There is no state switcher in the page.

## Type and color decisions

**Type: Archivo**, variable weight, Latin subset, embedded as base64 WOFF2 with a `system-ui, sans-serif`
fallback. SIL Open Font License 1.1, notice kept in the file. Source package:
`@fontsource-variable/archivo`.

- The guidance asks a new product for "one conventional general-purpose family that is actually loaded,
  with a system fallback" (`skills/design-review/SKILL.md`), and `typography.md` and `anti-patterns.md`
  advise against defaulting to Inter, Roboto, Arial or a system font. Archivo is a general-purpose
  grotesque outside that list.
- `skills/ui-polish-pass/SKILL.md` asks for tabular figures on changing numbers and timestamps. Libre
  Franklin was checked first and dropped because its packaged file has no tabular figures. Archivo has them.
- Roles are body 16, title 20, lead 24 or 28, message 40 or 64, and display 72 or 96, with the larger
  value at 1152px and wider. Letter spacing is the font default.

**Color: saffron `#F4B22B`.**

- `skills/design-review/references/color.md` says: "When a new product has no brand yet, choose one color
  that fits what the product is, and give it one or two large, meaningful places."
- The reference is the heat lamp over a kitchen pass. Saffron fills only the next-course band, and only
  while a course can be fired. The pale tint means the feed is live but nothing can be fired yet. The band
  goes dark when the feed is offline. Text and an icon state the same thing in every case.
- Neutrals are cool, green-tinted steel (`#E8EDEB`, `#D6DFDC`) with green-black ink (`#14211E`).
- A second hue, red `#A32A1C`, appears only in the feed alert strip.
- Calculated contrast: ink on saffron 8.89, secondary text on saffron 6.37, secondary text on the page
  6.14, disabled text on steel 5.35, secondary text on the dark band 8.46, white on the red strip 7.23.

Icons are Phosphor Icons, bold weight, MIT License, embedded as SVG symbols.

## Evidence summary (second capture)

Captured with `skills/design-review/scripts/capture.mjs` at 390x844 and 1280x800. All eight screenshots
were opened and inspected after each capture.

| Check | Result |
|---|---|
| Serious or critical axe violations | 0 |
| Horizontal overflow | none |
| Main landmark failures | none |
| Live region failures | none |
| Touch targets under 44px | none |
| Touch targets under 48px | none |
| Layout shift | maximum 0.04653, threshold 0.1, no failures |
| States rendered | default, loading, empty, error |
| Rendered font | Archivo |
| Foundation v2 report-only findings | none in any of the eight snapshots |

A separate browser script, kept outside the repository, also ran in Chromium against the final artifact:

- `Fire next course` and `Call station` each matched exactly one button by exact accessible name, with
  the enabled and disabled values in the states table, at both sizes.
- Firing, undo, release, the clock reaching a station's ready time, the call flow, reconnect and `hashchange`
  between all four states behaved as described above. Focus was checked after firing, after ending a
  call, and across the once-a-minute redraw.
- No horizontal overflow at 320, 375, 390, 640, 768, 1023, 1024, 1440 and 1920px, or at 195px, which
  equals 390px at 200 percent zoom.
- axe reported no violations with the intercom list open in default and error.
- No network requests and no console errors.

Source checks:

- `state-check.py` passed.
- `anti-pattern-check.py` gave two warnings. One looks for Tailwind breakpoint prefixes, and this file
  uses CSS media queries. The other matched letters inside the embedded font data.
- `accessibility-check.py` reported five buttons without labels. Those buttons have visible text after an
  icon, and axe reported no naming violation.

`setup-capture.mjs --check` first reported a missing Chromium binary. The installed Playwright expected a
different browser revision from the one present, so capture ran with the browser path pointed at the
installed revision. Nothing was installed in the repository.

## Repaired between captures

Found in the first capture:

- At 390x844 in error, `Call station` ran past the bottom of the first screen (820 to 876px). Shorter
  alert, status and helper copy moved it to 702 to 758px.
- Status text, station states and row text sat off their neighbors' baselines.
- Release buttons stretched to the row height on desktop.
- The status line wrapped to a second line on mobile in default and error.
- Loading placeholders were shorter than the rows they stand for, and message headlines sat too close to
  the line below.
- The disabled button had a cool gray fill on the pale saffron band.

Found by the interaction checks and a width calculation, before the second capture:

- Enlarged text overflowed sideways, so a one-column layout was added for very narrow or zoomed screens.
- By calculation the three-column rows left about 80px for the dish at 1024px, so that layout now starts
  at 1152px.
- The intercom list could open below the visible area on a phone, so it now scrolls into view.

A few screenshots of interactions and other widths were viewed during this step, in addition to the two
captures.

## What remains imperfect

- Layout shift is 0.04653 in empty at 390x844. It was 0.04774 in the first capture. The cause was not
  confirmed.
- In empty, the list under "Firing order" shows bookings, marked "First to arrive", not courses to fire.
- In empty on desktop, the Table 11 note wraps with one word on its second line.
- The loading band is 23px shorter than the default band at 1280px and 10px taller at 390px, so content
  moves slightly when orders arrive.
- At 1280px the band has open space between the table name and the actions.
- Mobile WebKit, screen readers and physical devices were not tested.
- `rendered/evidence.json` records the local file address the capture tool was given.
