# Builder report: greenhouse-irrigation

- **run id:** 2026-12-26-font-advice-by-job
- **behavior commit:** d662e0a
- **artifact:** `artifact/index.html`, SHA-256 `53aa1938989811a4fe8f2c822ff7f689258f0a9518c7e339c734722be879dc59`
- **evidence:** `rendered/evidence.json`, SHA-256 `45e76371e494b4ab91b1418eba93e19b3ad2e8cf34c8cec12bfd008e4170d909`
- **capture runs used:** 1 of 2

## Guidance followed

- `skills/agentic-design-system/SKILL.md`, with the utility profile in `contracts/visual-foundation.v2.json`
- `skills/agentic-design-system/presets/utilitarian-app.md` (the dense-dashboard preset and `routing/ROUTING.md` were read for comparison)
- `skills/design-review/SKILL.md` and its references for typography, color, layout, spacing, alignment, anti-patterns, mock data, UX writing, mobile, responsive, motion and capture routing
- `skills/ux-baseline-check/SKILL.md`, `skills/ui-polish-pass/SKILL.md`, `skills/ember/SKILL.md`
- `testing/regression/adjacent-actions-v1.3.1/contract.md` and this case's entry in `suite.json`

The baseline folder, other runs, other cases, git history and the changelog were not opened.

## What was built

An irrigation page for a fictional site, Marsh Lane Glasshouse, with one spine. A full-width field at the top holds the next run and the two actions. A pipe leaves that field and passes each zone in watering order, with start time, minutes, moisture against its target range, and litres. It ends where the run ends. A skipped zone sits below the end of the pipe.

- **Default:** the 14:20 run, five zones, 42 minutes, 4,604 litres. Bay 4 is 11 points below target and is the only outlined row. Bay 6 is skipped. Both actions are enabled.
- **Loading:** placeholders in the same layout and a status message. Adjust schedule is disabled, with the reason beside it, because no plan has loaded. Call grower is enabled.
- **Empty:** no run is planned. The field becomes an outline and the pipe is drawn empty. Moisture for all six zones still shows, all in range. Both actions are enabled.
- **Error:** telemetry offline since 13:41, safe mode. Adjust schedule is a native disabled button with a lock, a dashed outline and the reason above it. Call grower stays enabled. The page adds what to ask the grower, a backup contact and Check connection. Readings are labelled as last known and drawn as outlined marks.

Adjust schedule works. It opens steppers for the start time and each zone's minutes, recalculates every later time and total, and offers Save, Discard and Undo. If the state changes to error with unsaved changes, the alert says they were not sent. Times, totals, counts and the exceptions sentence are calculated from one data block in the script.

## Type

Overpass, one variable family, embedded in full as the latin file. Eight families were rendered with this page's own content (the run time, zone rows, a small line with pressures, litres and a phone number): Public Sans, Work Sans, Figtree, Hanken Grotesk, Overpass, Commissioner, IBM Plex Sans and Atkinson Hyperlegible Next. Libre Franklin and Source Sans 3 were downloaded and had their figures checked, but were not rendered. The Libre Franklin file has no tabular figures.

Overpass was chosen because its tabular figures stay compact in the narrow time column, its small text stayed clear, and its road-sign origin suits a page read at a glance on a working site. Public Sans figures were wider and opened gaps around the colon in times. Atkinson's slashed zeros crowded the times and phone numbers. System fonts are the fallback.

The font file sets letters high in the line, so the page overrides its ascent and descent to center the capitals. Text sizes are 15, 17, 22 and 28 px on desktop plus one large size for the run time (128 px) or the no-run heading (64 px).

## Color

The main color is a light leaf green, `#bfe184`, on green-tinted neutrals with dark green ink `#14261c`. It has two large jobs: the field and pipe when the schedule can be changed, and the target range on each moisture scale. In error the field, pipe and target ranges lose the green, and Call grower is the one green element. Rust `#9c3a06` is used only for the zone that needs attention. Every state is also given in words, and the lock, pattern and outlined marks repeat it without color.

## Licenses

- Overpass: SIL Open Font License 1.1, copyright 2021 The Overpass Project Authors, file from Fontsource, unmodified.
- Phosphor Icons, bold: MIT License, copyright 2023 Phosphor Icons.

Both notices are in a comment in the artifact.

## Evidence summary

| Check | Result |
|---|---|
| Serious or critical axe violations | 0 (0 violations of any level in all 8 snapshots) |
| Horizontal overflow | none |
| Main landmark, live regions | present in every required state |
| Touch targets under 48 px | none |
| Layout shift | 0 in all 8 snapshots |
| States rendered | default, loading, empty, error, all distinct at both sizes |
| Report-only foundation findings | none; divider count is 6 in default, loading and error, 0 in empty |

All eight screenshots were opened and inspected. The builder's own scripts also checked, at both sizes: each action's exact name appears once in all four states with the enabled or disabled state described above; the adjust, save, undo, discard-on-error and check-connection steps work in Chromium; no network requests; and no horizontal overflow at 320, 375, 768, 900, 1024 and 1800 px.

Source checks: the state check passed. The anti-pattern check gave two warnings, for responsive breakpoints it did not detect (the page uses CSS media queries) and for placeholder text (no placeholder copy is on the page). The accessibility check warned of three h1 elements; these are alternative templates in the script and one is rendered at a time.

## Repairs

None between captures, since only one capture was run. Repairs made earlier, from previews: zone order and moisture values that disagreed about which zone was driest, steppers that overflowed on desktop, overlapping columns near 900 px, and a layout shift of 0.11 in one phone preview of the error state. The page now waits for the embedded font, for up to one second, before it draws.

## What remains

- WebKit was not available here, so Safari behavior is not verified.
- While the schedule is being adjusted, the Adjust schedule button is replaced by Save schedule and Discard changes.
- Call grower is a phone link. On a computer with no calling app it may do nothing, so the number is printed next to it.
- The clock is fixed at 13:52 and Check connection always reports that telemetry is still offline, because the data is synthetic.
- On a phone the error page is long (2,608 px) and Bay 4 starts below the first screen, after the contact and the list of what to ask.
