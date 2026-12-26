# Builder report: Glasshouse irrigation

- **Run id:** `2026-12-26-font-and-color-guidance`
- **Behavior commit:** `ff6871f`
- **Case:** `greenhouse-irrigation`
- **Foundation profile:** `utility` (operations surface)
- **Preset:** `utilitarian-app`
- **Captures used:** 2 of 2
- **Artifact:** `artifact/index.html`, SHA-256 `1cb09ac2e80bacb56ed5b211716ab06c05a72f2012d4ea905926934633afcb99`
- **Evidence:** `rendered/evidence.json`, SHA-256 `49695b2260a15301a9cff954a9074147bae9805ca70f026761d936a0d0cbb9f8`

The page was built from `outcome.md`, the suite contract and the current guidance. The baseline,
other runs, git history and the changelog were not opened.

## Guidance followed

- `skills/agentic-design-system/SKILL.md`, with `contracts/visual-foundation.v2.json`,
  `routing/ROUTING.md`, `presets/README.md`, `presets/utilitarian-app.md` (and its JSON).
  `presets/dense-dashboard.md` was read for comparison and not selected.
- `skills/design-review/SKILL.md`, with these references: `typography`, `color`, `spacing`,
  `layout`, `alignment`, `anti-patterns`, `responsive`, `mobile`, `ux-writing`, `mock-data`,
  `motion`, `capture-routing`.
- `skills/ux-baseline-check/SKILL.md` for states and the adjacent-action sweep.
- `skills/ui-polish-pass/SKILL.md` for control geometry, data grammar and the interaction states.
- `skills/ember/SKILL.md` was read. No Ember review is included, because this report states facts
  and leaves judgment to the independent grader.

## What was built

The page answers three questions in one panel: what is wrong, can the schedule be changed, and who
to call. Beside it (below it on a phone) the next watering run lists all eight zones in the order
their valves open.

- **Information spine.** One white band marks the 60 to 70% moisture target and runs down through
  every zone. Each zone's moisture is a bar measured against that band, so the zone that falls short
  shows as a gap. Lighter green is the predicted level after the run. Rust hatching is the shortfall
  that remains.
- **Exceptions sit with their zone.** Zone 4 has low line pressure and Zone 7 has a silent drain
  sensor. Zone 4 is also the page headline and has the only tall row.
- **Adjust schedule** opens an inline editor for the run start and Zone 4's minutes. The run list
  previews each change and says it is not saved. Saving offers Undo. At the longest setting Zone 4
  still ends 4 points short, which is why the page also points to the filter and the grower.
- **Call grower** opens a `tel:` link and reports that in a status message. The number is also
  printed on the page.

| State | Headline | Adjust schedule | Call grower | What changes |
|---|---|---|---|---|
| default | Zone 4 is drying out | enabled | enabled | live run and predicted levels |
| loading | Reading the glasshouse | natively disabled | enabled | zone names stay, values are placeholders |
| empty | No watering planned | replaced by Plan first run, enabled | enabled | crop changeover steps leading to a first run |
| error | Telemetry is offline. Check Zone 4 by hand. | natively disabled | enabled | last readings in dashed neutral bars, each marked 13:41 |

A line above the buttons always says whether the schedule is open or locked. When it is locked, the
disabled button has a lock icon, a dashed border and no fill, and Call grower takes the filled style.
The error state adds Check for readings, which only re-checks telemetry and changes no schedule.

## Type decision

**Commissioner**, one family, variable weight, embedded as WOFF2 with a `system-ui, sans-serif`
fallback. It is licensed under the SIL Open Font License 1.1.

- The `utilitarian-app` preset asks a new product to "choose one conventional general-purpose family,
  actually load it, and keep a system fallback."
- `typography.md` and `anti-patterns.md` warn against Inter, Roboto, Arial and system fonts as
  unexamined defaults, so those were left out.
- Eight open families were rendered with this page's own text. Commissioner was chosen for its open
  letterforms and even tabular figures. Atkinson Hyperlegible Next was rejected because its slashed
  zeros were noisy across so many clock times and percentages.
- Tabular figures are used in the run list and steppers only. Prose uses proportional figures.

## Color decision

**Bottle-glass green**, `#0a4a3b` for the panel and `#10654f` for the bars.

- `color.md` says "Restraint means one clear color decision, not no color. When a new product has no
  brand yet, choose one color that fits what the product is, and give it one or two large, meaningful
  places."
- The color is that of thick glass seen at its edge. It has two large places, the panel and the
  moisture bars, and stands for water.
- In the error state the green goes away from both places, because the page no longer has live water
  readings. The panel turns charcoal and the bars turn neutral with dashed outlines.
- Rust (`#9b430d`, with `#ffc58a` on dark) is the only other hue. It marks exceptions and shortfall,
  always with text, and with an icon or hatching.
- Neutrals carry a slight green tint. There is no pure black or pure gray.

Icons are inline SVG from Lucide (ISC license), one family throughout.

## Evidence summary, second capture

| Check | Result |
|---|---|
| Snapshots | 8 (4 states at 390x844 and 1280x800) |
| Axe violations, any impact | 0 |
| Horizontal overflow | none |
| Main landmark | present in all 8 |
| Live regions | status region in default, loading and empty, alert region in error |
| Touch targets under 48px (and under 44px) | none |
| Layout shift | 0 in all 8, threshold 0.1 |
| States rendered | 4 of 4, four distinct render signatures at each size |
| Rendered font | Commissioner |
| Modal surfaces | none on the page |
| Report-only foundation candidates | 0 in every category, 0 dividers |

All eight screenshots of both captures were opened and inspected.

A separate scripted check in Chromium at both sizes, outside the ADS capture, found:

- `Adjust schedule` and `Call grower` each appear once by exact accessible name in default, loading
  and error. Their enabled states match the table above.
- `hashchange` switches between all four states without a reload.
- Editing, step limits, Save, Undo, Plan first run, Call grower and Check for readings all respond.
- Axe reports no violations with the editor open.
- No network request is made. The only outgoing navigation is the `tel:` link.
- No horizontal overflow at 320, 375, 768, 1024 or 1800px, checked in default and error.

Source checks: `state-check.py` and `accessibility-check.py` pass. `anti-pattern-check.py` gives two
warnings, both false for this file. "No responsive breakpoints" looks for Tailwind prefixes, and the
page uses CSS media queries. "Placeholder text" matches letter runs inside the base64 font data.

## Repaired between captures

The first capture failed one gate. Layout shift was 0.182 in default and 0.133 in error, both at
390x844, because text was drawn in the fallback font and then reflowed.

1. The page now waits for the embedded font before its first draw, with a one second limit.
2. Values in the right-hand column align right at phone width.
3. The line about later runs was shortened so it no longer wraps to a stray line on desktop.
4. The first-run block in the empty state lost a 1px misalignment.
5. Status messages are written after their live region exists.

While the page was being written, before the first capture, local preview renders were also used.
They led to fixes for a wrapped Adjust schedule label, a text collision at 1024px and a wrapped zone
label at 320px.

## What remains imperfect

- `setup-capture.mjs --check` reports a missing Chromium binary in this environment. Capture ran with
  the installed Chromium through `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`, which `capture.mjs` supports
  and the setup check does not read. Nothing was installed for capture.
- `rendered/evidence.json` contains the local file address that the capture tool records.
- Only Chromium was used. WebKit, real phones and screen readers were not tested.
- The page clock is fixed at 13:58, so countdowns do not move. All data is synthetic.
- Call grower depends on the device having a phone app. The page cannot tell whether the call started.
- In the empty state at 1280x800 the lower third of the page is blank.
- The error state is 2px taller than the 800px viewport at 1280 wide.
- In the error state the 13:41 reading time repeats on all eight zones.
- Opening the editor or saving redraws the panel, so a screen reader may repeat the telemetry line.
- Without JavaScript the page is blank.
