# Builder report: Kitchen service pass

- **run id:** 2026-12-26-font-advice-by-job
- **behavior commit:** d662e0a
- **artifact:** `artifact/index.html`
- **artifact SHA-256:** `31318dcb07de19446dace5e6697fa5de49452c4f64fd87ab93cbab38a8f6e105`
- **evidence:** `rendered/evidence.json`
- **evidence SHA-256:** `590706beec2949b80f8feb28670daf2d353d8cecf5a049fbb145333843acc568`
- **capture runs used:** 2 of 2

## Guidance followed

- `skills/agentic-design-system/SKILL.md`
- `skills/agentic-design-system/presets/README.md` and `utilitarian-app.md` (utility profile). `dense-dashboard.md` was read and not chosen.
- `skills/agentic-design-system/contracts/visual-foundation.v2.json`
- `skills/agentic-design-system/routing/ROUTING.md`
- `skills/design-review/SKILL.md` and its references `typography`, `color`, `anti-patterns`, `layout`, `spacing`, `alignment`, `mock-data`, `ux-writing`, `mobile`, `responsive`, `capture-routing`, `motion`, `inspiration`
- `skills/ux-baseline-check/SKILL.md` and `skills/ui-polish-pass/SKILL.md`
- `skills/ember/SKILL.md` was read. No Ember review or verdict is included because grading is left to the independent grader.

## What was built and why

- **Spine.** One vertical line runs from the course that fires next, down through the rest of the firing order, to the held tables. Times sit to its left and tables to its right. The line turns dashed for held tables, which are out of the order. It stays unbroken on the phone layout.
- **Next course.** The largest item is the next table, with its dish, guest count, diet note and place in the seven-course menu. Beside it are a plain statement of whether the course can be fired, the reason, and the two actions.
- **Holds.** Two held tables show how long they have been held, why, and when they were due. The dining room releases holds, so the screen offers no release control.
- **Stations.** Four stations show ready or not ready in words with an icon, what they are cooking, and which of them cooks the next table.
- **Data.** Fire times come from one menu model (cook time and eating time per course). Relative times, station work, table and guest counts and the state copy are calculated from the same records.

### States

| State | What it shows | Fire next course | Call station |
|---|---|---|---|
| default | 19:42, Table 4 is clear to fire at 19:43 | enabled | enabled |
| loading | Placeholders in the same layout, status text, `aria-busy` on the order | disabled | enabled |
| empty | 17:48, before the first table arrives at 18:00, tonight's arrivals on the spine | disabled | enabled |
| error | Feed offline since 19:41, alert, order and stations labeled as of 19:41 | disabled | enabled |

In every state where firing is off, `Fire next course` uses the native `disabled` attribute, a dashed outline and a written reason. `Call station` takes the filled style because it is the valid action.

### Behavior

- Firing moves the table to its next course, updates the stations and offers an undo that names the table. A second press within 1.2 seconds is ignored, because it would fire a different table.
- Firing is also blocked, with the reason shown, when the previous course has not gone out or a station is not ready.
- `Call station` opens a dialog to choose a station. Calls are described as running on the kitchen intercom, separate from the order feed.
- `Reconnect feed` in the error state goes through loading and back to default.

### Type

- **Overpass**, one variable family, weights 400 to 800, tabular figures on. It is embedded as a 17,900-byte Latin subset with a system fallback.
- It was compared with Atkinson Hyperlegible Next, Archivo, Public Sans, Figtree and Instrument Sans, using the real times, table numbers, dishes and buttons at final sizes, plus a blurred row to imitate reading at a distance. Libre Franklin was dropped earlier because the packaged file has no tabular figures feature.
- Reasons for the choice: figures stayed distinct in the blurred row, small text kept open spacing, times were compact enough for the narrow time column, and its road-sign origin suits a screen read while standing. Atkinson's slashed zero made times such as 20:00 busier. Archivo set tightly at small sizes. Public Sans set times wider.

### Color

- Neutrals are cool, slightly green grays, after a stainless steel pass.
- The main color is heat-lamp yellow, `#F8B81A`. It fills the full-width band behind the next course only when that course can be fired. In loading, empty, error and blocked cases the band is neutral.
- A dark red, `#9C2318`, is used only for the offline alert.
- Calculated contrast: dark text on yellow 9.34, secondary text on gray 6.5, disabled button text 5.49, white on red 7.87.

## Licenses

- Overpass: Copyright 2021 The Overpass Project Authors, SIL Open Font License 1.1. Subset and embedded, with the notice in the file.
- Icons: Phosphor Icons, bold weight, Copyright (c) 2023 Phosphor Icons, MIT License. Eleven icons inlined, with the notice in the file.

## Evidence summary (second capture)

- 8 snapshots, 4 states at 390x844 and 1280x800, all four states rendered and distinct at each size
- Serious or critical axe violations: 0
- Horizontal overflow: none
- Main landmark: present in all snapshots
- Live regions: status in all snapshots, alert in error
- Touch targets under 48px: none
- Layout shift: maximum 0, threshold 0.1
- Dialog checks (initial focus, Tab containment, Escape, focus return, inert background): verified in all 8 snapshots
- Report-only findings: no one-edge rounded borders, forced uppercase, status dots, dot glyphs, colons, em dashes or type outliers. Divider count is 6 to 10, which is the spine itself.
- All eight screenshots were opened and read.

Separate checks in Chromium outside the capture: firing, double press, undo, blocked firing, calling, reconnecting, hash changes, the minute tick, no overflow from 320px to 1920px, no overflow with text at 200 percent, and no network requests.

Source checks: `state-check.py` passed. `anti-pattern-check.py` gave one warning for missing Tailwind breakpoint classes; the page uses CSS media queries. `accessibility-check.py` gave one warning for three buttons without labels; all three have text that the source pattern does not detect, and axe reported nothing.

## Repaired between captures

- **Tab left the dialog.** The first capture failed the Tab containment check in all 8 snapshots, because Tab on the last control moved to the browser. Focus now wraps inside the dialog.
- **Layout shift near the limit.** The first capture measured up to 0.0948, caused by the embedded font replacing the fallback. The first paint now waits for the font to decode, for at most 500 ms.
- License notices were expanded and one unused color was removed.

## What remains imperfect

- In error the time label reads "Was due 19:43" while the clock reads 19:42, so a planned time is described in the past tense. This was noticed after the last allowed capture and left as is, so the evidence still matches the artifact.
- At 1280x800 the first screen ends at the "On hold" heading. The held tables need a scroll, although the count appears in the header.
- On the phone, stations are below the full order and need a scroll. The next course's own station readiness is stated above the buttons.
- The loading band is 26px shorter than the default band at 1280px wide.
- The main color appears only in the default state, so the other three states are mostly neutral.
- The feed, calls and reconnection are simulated. Reconnecting always succeeds.
- WebKit was not available, so Safari behavior is not verified.
