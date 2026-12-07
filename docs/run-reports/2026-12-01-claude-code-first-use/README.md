# First use in Claude Code, end to end

**Date:** 2026-12-01
**Question:** after a new user follows the homepage, does a real coding agent actually use ADS?

## Setup

- A small sample product, "Ledgerly" (Vite + React): invoicing for small businesses, with `Button`,
  `Card` and `TextField` components, a `tokens.css` file, and a rough account settings page.
  The page had no save feedback, no validation, an editable masked card number and an unlabeled
  invite field, and it overflowed sideways on a phone.
- ADS installed with the exact homepage command:
  `npx skills add aa-on-ai/agentic-design-system --agent claude-code --copy --yes`
  (11 skills copied to `.claude/skills/` in about 5 seconds).
- Claude Code run headless (`claude -p`) with the homepage's example request, word for word.
  Permissions were scoped to file edits in the project plus `npm`, `npx`, `node`, `python3` and
  read-only `git`.
- Two runs:
  1. **Install only**, with no screenshot setup.
  2. **Install plus the guide's setup step:**
     `node .claude/skills/design-review/scripts/setup-capture.mjs`.

## What happened

| | Run 1: install only | Run 2: install + screenshot setup |
|---|---|---|
| Loaded the ADS skill first | yes | yes |
| Read the product, components and tokens before building | yes | yes |
| Built with the existing components and tokens | yes, plus one new `StatusMessage` | yes, plus `StatusMessage` and three icons |
| Captured a baseline before changing anything | yes, with its own script | yes, with ADS `run-capture.mjs` |
| ADS capture evidence (axe, overflow, targets, layout shift) | **no** | yes: baseline failed overflow at 390px; candidate passed every gate |
| Exercised interactions and states in a browser | yes (64 checks) | yes (135 checks) |
| Caught and fixed a real defect during proof | no | yes: an error appearing mid-tap moved Save from under the finger |
| Presented "Ember's review" with a verdict and scope | yes | yes |
| Flagged decisions for the human | yes (border contrast, card fields) | yes (border contrast, card fields, undo vs confirm, invented copy) |
| Turns, time, cost | 51, 6 min, $2.63 | 55, 8 min, $3.16 |

![Desktop: original page and run 2's validation state](desktop-before-after.webp)

![Mobile: original page, then run 2's default, validation and invite-sent states](mobile-before-after.webp)

## Findings

1. **With screenshot setup done, ADS ran as designed.** The agent followed
   understand → choose → work → prove → decide:
   - It named who the page is for.
   - It kept the product's components and tokens.
   - It captured a baseline and the candidate through ADS.
   - It fixed a defect the proof step found.
   - It closed with a scoped verdict, plus the decisions that belong to a person.
   It reported the faint input border as a conflict with the product's identity instead of
   silently changing a token.
2. **Without screenshot setup, the agent skipped ADS capture and didn't say so.** It found a
   browser on the machine and wrote its own Playwright script, so the run had no ADS evidence
   and no axe scan.
   - Ember's skill says to run `setup-capture.mjs --check` before capture and to report a
     missing prerequisite.
   - That guidance sits in Ember's page-review branch, not in the orchestrator's Prove step,
     which is the step a build task follows.
   - The homepage also said "the first run may ask to set up a browser". In this run it didn't.
3. **Both final messages ignored the short-handoff limit.** Ember's guidance asks for 120 words or
   fewer in chat. Both runs wrote clear reports of about 450–500 words.

## Changes made from this

- The homepage install steps and `llms.txt` now list screenshot setup as its own one-time step,
  with the path for each agent, instead of promising that the agent will ask.

## Follow-up: readiness check added to the Prove step

The orchestrator's Prove step and design-review now run `setup-capture.mjs --check` before the
first CLI capture. If something is missing, they report the missing piece and the setup command
instead of substituting a script, and they name any alternate route along with the checks it
skipped. The frozen suite was replayed for the gate
(`testing/regression/adjacent-actions-v1.3.1/runs/2026-12-01-capture-readiness-replay`): all
40 screenshots, the rendered text and the gates match the prior run byte for byte.

**Run 3** repeated run 1 exactly (install only, no screenshot setup) with the revised skills:

- **Checked first:** the agent ran `setup-capture.mjs --check` before capturing, and it reported
  Playwright missing.
- **Set up and captured:** it ran the setup, which these test permissions allowed through `node`
  and `npm`. It then captured the baseline and the candidate with ADS's `run-capture.mjs`.
- **Said so:** its handoff named the two dev dependencies the setup added and how to revert them.
- **Cost:** 71 turns, 10 min, $4.41.

## Not changed yet

- **Short handoff.** Decide whether to enforce the 120-word limit or relax it (finding 3).

## Limits

- **Small sample:** one sample product, one agent (Claude Code), two runs. These are
  observations, not a measurement.
- **No comparison:** there was no run without ADS, so this shows that the agent used ADS, not how
  much ADS improved the result.
- **Container differences:** the container already had a browser installed, which made the
  run 1 shortcut possible. WebKit wasn't available, so Safari wasn't checked.
- **Scoped permissions:** some exploratory commands were refused. The agent worked around them.
