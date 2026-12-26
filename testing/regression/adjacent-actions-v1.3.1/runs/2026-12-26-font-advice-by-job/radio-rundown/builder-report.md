# Builder report: Community radio rundown

- **run id:** 2026-12-26-font-advice-by-job
- **case:** radio-rundown
- **behavior commit:** d662e0a
- **artifact:** `artifact/index.html`, SHA-256 `2e0e6795d1178a07021f124f7b0c3b537d45c878de04a8e93afc9bcf65e5dd2b`
- **evidence:** `rendered/evidence.json`, SHA-256 `aacefebf41e0d9a715c86b4f465ba354a06418ae7e84f199127eee93403bb010`
- **capture runs used:** 2 of 2

## Guidance followed

- `skills/agentic-design-system/SKILL.md`
- `skills/agentic-design-system/presets/README.md` and `presets/utilitarian-app.md` (chosen preset; `presets/dense-dashboard.md` was read and not used)
- `skills/agentic-design-system/contracts/visual-foundation.v2.json`, utility profile
- `skills/agentic-design-system/routing/ROUTING.md`, `workflows/mobile-review.md`
- `skills/design-review/SKILL.md` and its references for typography, color, layout, spacing, alignment, responsive, mobile, motion, UX writing, mock data, anti-patterns and capture routing
- `skills/ux-baseline-check/SKILL.md`, `skills/ui-polish-pass/SKILL.md`
- `skills/agent-friendly-design/SKILL.md`, items 1 to 3 (semantic HTML, ARIA, machine-readable state)
- `skills/ember/SKILL.md` was read. No Ember review was written, because this packet goes to a separate grader.

## What was built

A rundown for The Long Lunch, a one-hour magazine show on an invented station, seen by its producer at 12:22:40.

- **One spine.** The on-air band and the rundown below it share the same columns: time, segment, amount. The band is the current row at large size, with the time left as the biggest thing on the page.
- **Timing risk where it happens.** The Town Hall line is booked for 12:40:00. An earlier segment ran 1:10 over, so the rundown reaches the line at 12:41:10. A marker sits in the list at that point and says "1:10 late". The bar in the band draws the same hour to scale and shows the overlap.
- **Next valid response.** The next segment is open by default and has two halves, one for the order and one for the host. Each says what its action would do to the 12:40:00 line.
- **One calculation.** Start times, lateness, time in hand and show end all come from one projection that is redone every second. If the on-air segment overruns, the numbers move together.
- **Working actions.** `Move segment` lists every other place with its effect, including guests who would not have arrived yet, and can be undone. `Call host` simulates a call and can log an agreed trim, which also works while the order is locked. Telephony and playout are simulated in the page.

### States

| state | what shows | Move segment | Call host |
|---|---|---|---|
| default | show live, 6 segments to air, Town Hall line 1:10 late | enabled, main action | enabled |
| loading | neutral band, placeholders in the final layout, live studio clock | disabled, reason shown | disabled, reason shown |
| empty | 11:41:40, 18:20 before the show, 60:00 to fill, copy last Saturday's order | disabled, nothing to move | enabled, calls the presenter |
| error | schedule locked by playout since 12:21:05 | natively disabled, lock icon, reason shown | enabled, main action |

In error the advice changes from moving the segment to asking its host to run it in 0:50. On phones the host half comes first in that state.

## Type

IBM Plex Sans, one family, embedded. Nine open families were compared on this page's own words and times: IBM Plex Sans, Public Sans, Libre Franklin, Figtree, Atkinson Hyperlegible Next, Schibsted Grotesk, Archivo, Rubik and Commissioner. IBM Plex Sans, Archivo, Rubik and Commissioner were then compared in the built page at both sizes.

Reasons for the choice:

- The page is mostly times such as 12:41:10. Plex figures are equal width by default and the 1 has a foot, so these times stay evenly spaced.
- The time column kept the same width in regular and bold. In Rubik the bold times were wider.
- The capital O and the zero are easy to tell apart. In Rubik, "On air" and "Okafor" looked as if they began with a zero.
- Archivo's 1 has no foot and left gaps in the times. Commissioner spaced its figures unevenly at 16px. Schibsted Grotesk set the colon very wide. Atkinson's slashed zero was busy in times ending in 00. The packaged Libre Franklin file had no equal-width figures.

Roles are 14, 16, 20, 28 or 40, and 68 or 104 pixels. The larger value of each pair is for wide screens. The empty-state heading is 28 at both sizes. There is no custom letter spacing.

## Color

- Main color: on-air red `#a5192c`, after the red light outside a live studio. It fills the band only while this show is live, so loading and empty have a neutral band.
- Neutrals are lightly tinted toward that red. Main buttons and the lock strip use the dark ink `#24191c`.
- Yellow `#ffdd86` marks lateness only, always with words, and with an icon in the list.
- Calculated contrast: white on red 7.57, secondary text on the page background 6.72, marker text on yellow 11.5, disabled label 5.44.

## Licenses

- IBM Plex Sans: SIL Open Font License 1.1, copyright 2017 IBM Corp., Reserved Font Name "Plex". The variable latin file from `@fontsource-variable/ibm-plex-sans` 6.0.0 is embedded unmodified (46,404 bytes), so the reserved name can be kept. The full license is in the file.
- Phosphor Icons, bold weight, `@phosphor-icons/core` 2.1.1: MIT License, copyright 2023 Phosphor Icons. The full license is in the file.

## Evidence summary (second capture)

- Serious or critical axe violations: 0. All axe violations in the capture: 0.
- Horizontal overflow: none. Main landmark failures: none. Live region failures: none.
- Touch targets under 48px: none.
- Layout shift: 0 in all eight snapshots.
- States rendered: default, loading, empty and error, each with its own signature.
- Report-only visual foundation candidates: 0 in every category.
- All eight screenshots were inspected.

Checked separately in Chromium with the builder's own scripts, on the same file:

- Each action's accessible name appears exactly once in each state, with the enabled states in the table above.
- Move, undo, call, trim, end call and copy order work, and focus lands on a sensible control after each.
- Hash changes switch the state. An on-air overrun updates every dependent number.
- No horizontal overflow at 320, 360, 768 and 1800 pixels wide.

Source checks: accessibility and state checks passed. The anti-pattern check gave two warnings. "No responsive breakpoints" does not match the file, which has width media queries. "Placeholder text" matches letters inside the embedded font data; no match remains when that data is removed.

## Changed between captures

The first capture passed every gate. These were changed before the second:

- The page now waits for the embedded font, up to 400 ms, before drawing. This removed a small layout shift (0.027 in empty at 390 pixels).
- On phones in error, the host half now comes before the held order half, so `Call host` ends at 849 pixels instead of 1022.
- Advice text is darker, and the held half is quieter than the half that still works.
- The phone countdown is slightly smaller.

## What remains imperfect

- At 390 by 844 in error, the bottom 5 pixels of `Call host` fall below the first screen.
- On phones the overlap in the to-scale bar is only a few pixels wide. The marker in the list carries the exact figure.
- The pale block in the bar is the opened segment, and nothing on the page says so.
- Rows in the list touch each other. Each is at least 68px high, but there is no 8px gap between them.
- When the on-air segment ends, the page counts the overrun but does not advance to the next segment.
- WebKit, real devices and screen readers were not tested.
- `rendered/evidence.json` holds the local file address that the capture command wrote.
