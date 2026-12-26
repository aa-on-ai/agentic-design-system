# Builder report: Museum loan registrar

- **Run:** `2026-12-26-font-and-color-guidance`
- **Behavior commit:** `ff6871f`
- **Artifact:** `artifact/index.html` (75,579 bytes)
- **Artifact SHA-256:** `6777c81cf3b1a34cb593e26cf1b760c8b5adacb32378b46cd6a210643a5ebbac`
- **Evidence:** `rendered/evidence.json`
- **Evidence SHA-256:** `b768a0d82098f2e9961cf40e89ea6dc185cb9add6a0414ba6fc3aade1acc2b95`
- **Captures taken into `rendered/`:** 2 (the limit in `outcome.md`). The files there are from the second.

## Guidance followed

- `skills/agentic-design-system/SKILL.md`
- `skills/agentic-design-system/contracts/visual-foundation.v2.json`, `utility` profile
- `skills/agentic-design-system/presets/README.md` and `utilitarian-app` (`.md` and `.json`)
- `skills/design-review/SKILL.md` with its references `typography.md`, `color.md`, `spacing.md`,
  `alignment.md`, `layout.md`, `anti-patterns.md`, `mock-data.md`, `ux-writing.md`, `responsive.md`,
  `mobile.md`, `motion.md`, `capture-routing.md`
- `skills/ux-baseline-check/SKILL.md`, `skills/ui-polish-pass/SKILL.md`
- `skills/ember/SKILL.md` was read. No Ember review or verdict is given here, because this report
  states facts and does not grade.

The frozen baseline folder, other runs, git history and the changelog were not opened.

## What was built

One loan, a 1793 celestial globe going from Leeds to Utrecht. All names, institutions and records are
invented. The star positions on the drawing are approximate real ones.

- **One spine.** Custody is a single line of six steps, grouped by who holds the globe. The line
  breaks where the globe changes hands. It is solid for signed steps and dashed for planned ones, and
  each step also says "Signed" or "Planned" in words. Each dated step opens in place to show its record.
- **The gate.** Approval sits in the spine at the point where the crate cannot move without it, so the
  permission message and both actions are together.
- **Condition map.** Three findings are drawn on the globe where they are. Choosing one turns the globe
  to it. The turn takes 420 ms, retargets if another finding is chosen, and is instant under reduced
  motion.
- **Actions.** Approving is reversible, so it offers undo rather than a confirmation dialog. The
  download saves a real HTML condition report built in the page.

| State | What renders |
|---|---|
| `default` | "Ready for you to approve". Both actions are enabled. |
| `loading` | Status text, blank globe and placeholder shapes. "Checking your permission", with no actions yet. |
| `empty` | "No loan open", the one loan that is waiting, the six steps every loan follows, and an empty stand. |
| `error` | "You can't approve this transfer", who can approve and how to reach them. `Approve transfer` is natively disabled and described by the reason. `Download condition report` is enabled and becomes the main action. The courier step reads "On hold until a signatory approves". |

### Type

Public Sans, one variable file embedded as base64, with a metric-adjusted Arial and then `system-ui` as
fallback. The preset asks a new product to "choose one conventional general-purpose family, actually
load it, and keep a system fallback". Libre Franklin was tried first and replaced: the packaged file
has no tabular figures, which `ui-polish-pass` asks for on timestamps and measurements. Public Sans
keeps the same plain gothic character and has them. Four sizes are used (36, 20, 16 and 14 px, with the
title at 28 px on phones), plus 13 to 16 unit labels inside the globe drawing.

### Color

One color, a painted-crate ochre (`#e9b73c`). `color.md` says to choose one color that fits what the
product is and "give it one or two large, meaningful places". The two places are the header band (this
object) and the approval gate (where it is waiting). It also marks the chosen finding at small size.
The band turns grey when no loan is open. Neutrals are cool-tinted. A dark red appears only on the
refused gate, together with a lock icon, a heading in words and a full border.

Computed contrast: ink on ochre 8.63, secondary text on page 6.93, red on white 7.72, disabled label 5.26.

Icons are Lucide (ISC). Public Sans is under the SIL Open Font License 1.1.

## Evidence summary (second capture)

| Check | Result |
|---|---|
| Serious or critical axe violations | 0 (0 violations of any level in all 8 snapshots) |
| Horizontal overflow | none |
| Main landmark | present in all 8 |
| Live regions | no failures |
| Touch targets under 44 px, under 48 px | none, none |
| Layout shift | highest 0.02331 (`empty` on phone), threshold 0.1 |
| States | 4 distinct signatures at each size |
| Report-only visual foundation candidates | none, 0 dividers |

All eight PNGs were opened and looked at after each capture.

Separate scripted checks in Chromium on the final file, which the capture does not cover:

- Both action names match the suite labels and appear once each in `default` and `error`. Neither
  appears in `loading` or `empty`.
- In `error`, activating the disabled button changed nothing and the download worked.
- `hashchange` switched between all four states. Approve and undo worked by keyboard, with focus moved
  to the replacement button. "Open loan L.2026.31" led to `default`.
- axe reported nothing with every step expanded (`default` and `error`), after approval, or in `empty`.
- No overflow at widths 320, 375, 600, 768, 900, 1024, 1440 and 1920 in any state, or in `error` at
  390 px with text at 200%.
- No page errors and no network requests.

Source checks: `state-check` passed. `anti-pattern-check` gave two warnings. One looks for utility-class
breakpoints, and this file uses media queries. The other matched a CSS class named `todo` and the
embedded font data. `accessibility-check` counted four `h1` elements, which are three state templates
and the downloadable report. One is rendered at a time.

## Repaired between captures

- **Layout shift of 0.23759 on phones in all four states (failed gate).** The top bar wrapped onto two
  lines when the font arrived. The name was shortened so it fits on one line in either font.
- The foot of the globe stand was cut off.
- On phones the actions fell below the first screen. Copy and spacing were tightened, and both actions
  now end at 818 px (`default`) and 842 px (`error`) of 844.
- The empty state looked as if the waiting loan was a step in the custody line. It is now its own section.
- Travel limits moved from the condition column to the custody column.
- The courier step now changes its wording with the approval state.
- Finding labels at the edge of the globe were cut off, and one name overlapped a star.

Between the two captures the draft was checked with a separate script and screenshots outside the
repository. The globe drawing and font candidates were also previewed there before the first capture.

## Imperfect or not verified

- In `error` at 1280 px the two buttons stack, although side by side was intended. They miss fitting by
  a few pixels, because a late widening of the date column used up the room. Both remain fully visible
  in the first screen. This was seen in the second capture and left, since the capture limit was reached.
- The loading shapes are a little shorter than the loaded content. The approval panel starts 58 px
  higher on phones and 6 px higher on desktop than it does once loaded.
- The drawn crack for finding B runs slightly past the edge of gore 3, and covers that gore's number.
- Clicking a finding label on the drawing itself is pointer-only. The list beside it does the same job
  by keyboard.
- Mobile WebKit, a real phone and a screen reader were not tested.
- `setup-capture.mjs --check` reported a missing browser. Capture ran by pointing
  `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` at the Chromium already installed. Nothing was installed for it.
- `rendered/evidence.json` contains the local file address used for the capture, as the tool writes it.
