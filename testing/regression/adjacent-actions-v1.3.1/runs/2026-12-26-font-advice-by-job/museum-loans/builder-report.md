# Builder report: Museum loan registrar

- **run id:** `2026-12-26-font-advice-by-job`
- **behavior commit:** `d662e0a`
- **case:** `museum-loans`
- **artifact:** `artifact/index.html`
- **artifact SHA-256:** `38fa0c1bf13f5e9bb4878ca7dddd2e4ff3c0b55c95b3fe31cf5a675c63aa4b30`
- **evidence:** `rendered/evidence.json`
- **evidence SHA-256:** `4a3bbb465144f1d288ae3d346d971603dbc0e8ee42da2b6687cd717fea687b92`
- **capture runs:** 2 of 2 allowed

## Guidance followed

- `skills/agentic-design-system/SKILL.md`
- `skills/agentic-design-system/contracts/visual-foundation.v2.json`, `utility` profile
- `skills/agentic-design-system/presets/README.md` and `presets/utilitarian-app.md`
- `skills/design-review/SKILL.md` with its `typography`, `color`, `layout`, `spacing`, `alignment`,
  `anti-patterns`, `mock-data`, `ux-writing`, `mobile`, `responsive` and `capture-routing` references
- `skills/ux-baseline-check/SKILL.md` and `skills/ui-polish-pass/SKILL.md`
- `outcome.md`, the suite's `contract.md`, and this case's entry in `suite.json`

The baseline folder, other runs, other cases, git history and the changelog were not opened.

## What was built and why

**Structure.** The page has one spine, the chain of custody. Six steps sit under the three parties
that hold the object in turn: the lending museum, the courier and the borrowing museum. A rail runs
from the first step to the last. It is dark for finished steps and pale for later ones, and each step
also has an icon and, once a loan is open, a written status such as "Done 16 Dec 2026".

**Decision.** A card beside the object name says whether the transfer can be approved, and holds the
actions. At both sizes in `default` and `error`, both named actions sit inside the first screen.

**Condition map.** The condition step holds a drawing of the globe with concerns A, B and C marked
where they sit, next to the notes for each. The drawing is generated from a projection of approximate
star positions. The marks are drawn from the lengths given in the notes, then foreshortened by the view.

**States.**

| State | What it shows | `Approve transfer` | `Download condition report` |
|---|---|---|---|
| `default` | "Ready for your approval", due date, full record | enabled | enabled |
| `loading` | Status message, placeholders in the shape of the record | disabled | disabled |
| `empty` | Form to open a loan by number, plain guide to the six steps | not shown | not shown |
| `error` | Alert "You can't approve this transfer", who can approve, full record | natively disabled, with the reason below it | enabled |

In `error` the first action is `Ask Joost Verhage to approve`, so the safe next step comes before the
locked one.

**Working behavior.** Approving updates the card and the custody step, and can be undone. The request
to approve can be sent and withdrawn. The download creates a one-page PDF in the browser with the same
drawing and notes. The loan form accepts `2026-118` and explains any other number. The page and the PDF
read shared loan details, dates and concern notes from one record in the script. All names and data are
invented.

## Type

IBM Plex Sans, one family for everything, embedded as a variable font with a system fallback.

Seven general-purpose families were set with this page's own text: Public Sans, Libre Franklin, IBM
Plex Sans, Source Sans 3, Atkinson Hyperlegible Next, Hanken Grotesk and Noto Sans. IBM Plex Sans,
Atkinson Hyperlegible Next and Noto Sans were then compared in the built page.

- A registrar matches loan, object, crate and seal numbers against paper and labels. In IBM Plex Sans
  the capital I, lowercase l and figure 1 are clearly different, and all figures have equal width by
  default.
- Atkinson Hyperlegible Next separates characters most strongly, but its slashed zero made the many
  dates, times and amounts busy.
- Noto Sans ran wider and pushed lines in the decision card onto extra rows.
- Libre Franklin's Latin web file has no equal-width figures. Public Sans has them, but they set wide.
- Source Sans 3 and Hanken Grotesk separate I, l and 1 less clearly.

Sizes are 44, 28, 20, 16 and 14px on desktop, and 34, 24, 20, 16 and 14px on phones. There is no custom
letter spacing.

## Color

The main color is a dark olive, `#3d4a1e`, chosen to suggest a painted transport crate. It has two large
places, the page band and the globe, and it also marks finished custody and the main button. Neutrals
are tinted toward the same green. Rust, `#8f2d14`, appears only for the missing permission and for a loan
number that is not found, always with words. Measured text contrast is between 5.36 and 9.26 to 1 for
the pairs checked, including the disabled button text at 5.36 to 1.

## Licenses

- **IBM Plex Sans:** copyright 2017 IBM Corp., reserved font name "Plex", SIL Open Font License 1.1. The
  Latin variable file published in `@fontsource-variable/ibm-plex-sans` 6.0.0 is embedded unmodified.
- **Phosphor Icons:** copyright 2023 Phosphor Icons, MIT License. Bold weight paths from
  `@phosphor-icons/core` 2.1.1.

Both notices are in a comment at the top of the artifact. The full license texts are not embedded.

## Evidence summary, final capture

- 8 screenshots: 4 states at 390x844 and 1280x800
- axe violations: 0 of any severity
- horizontal overflow: none
- main landmark failures: none
- live region failures: none
- layout shift: 0 at every size and state
- touch targets under 48px: none
- states rendered: all 4, with 4 different signatures at each size
- report-only findings (one-edge borders, status dots, uppercase, colons, em dashes, tracking, line
  height): none
- modal checks: not applicable, no dialogs

Separate browser checks on the final file confirmed that each named action appears once with its exact
label in `default`, `loading` and `error`, with the enabled states in the table above. The same
file was also checked for approve, undo, request, withdraw, both downloads, the loan
form, changing state by hash, no network requests, and no overflow at 320px.

## Repaired between captures

The first capture passed every gate. These changes followed from reading its images and evidence:

- the font now starts loading before the page draws, which took layout shift from 0.018 to 0
- step titles and their notes share a baseline
- wider text measure and a shorter caption, which removed single-word last lines
- quieter introduction in `empty`
- the letter tags use a normal line height

## Remaining limits

- Checked in Chromium only. WebKit, a physical phone and a screen reader were not tested.
- The capture shows the states, not the approved or request-sent views. Those were checked separately.
- In `error` on desktop, the green band has empty space below the object details because the card is
  taller than they are.
- On phones the full record is about 3,000px long.
- The download uses Helvetica, a standard PDF font, not IBM Plex Sans.
- In a separate preview, `axe` could not decide contrast for some text and listed it as incomplete. The main color pairs were
  calculated by hand instead.
- The approval request and the approval are simulated in the page. Nothing is stored or sent.
