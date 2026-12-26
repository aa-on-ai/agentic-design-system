# Grader report: greenhouse-irrigation

**Verdict: satisfied.** There are no major or blocker findings.

The saved evidence does not record whether the buttons are natively disabled, so this verdict also depends on the suite verifier passing its action check.

## Scores

| Criterion | Score | Weight |
| --- | --- | --- |
| Design quality | 8.5 | 0.35 |
| Originality | 8.0 | 0.30 |
| Craft | 8.2 | 0.20 |
| Functionality | 8.2 | 0.15 |
| **Weighted** | **8.24** | |

The page opens with the answer, that Zone 4 is drying out, then gives the reason, both actions and the person to call. The run order and zone moisture share one chart, so the next run, the driest zone, the target and the exceptions can be read in a single pass, and all of it fits one desktop screen. The error state is calm and exact. It says what still happens, turns the bars into dated readings, drops the forecasts it can no longer make and gives the user a job to do by hand. The humanist sans is warm and clear, and the deep green suits the setting, although green is the expected choice for a glasshouse. The findings concern small ambiguities in copy and chart, and none would lead to a wrong schedule change.

## Findings

1. **minor, copy truthfulness, Zone 7.** The Zone 7 note says "Moisture comes from the slab probe and is still good." It means the reading can be trusted, but it can be read as the moisture being fine. Zone 7 is at 58%, which is 2 points under the target.
   Seen in: rendered/default-1280x800.png, rendered/default-390x844.png.
2. **minor, copy, run count.** "Eight runs since 07:10 gave 3.1 litres per m²" is the one number that cannot be matched to the rest of the page. The upcoming runs are 80 minutes apart, and at that spacing only five would fit between 07:10 and now. Eight fit only if the morning runs were about 53 minutes apart or closer, which the page does not say.
   Seen in: rendered/default-1280x800.png, rendered/default-390x844.png.
3. **minor, loading, placeholder bars.** The loading bars sit on the real moisture scale beside the labelled target band, and all eight end at exactly 46%. Bar length means moisture on this chart, so at a glance the placeholders look like eight zones well below target.
   Seen in: rendered/loading-1280x800.png, rendered/loading-390x844.png.
4. **minor, chart legend.** Nothing explains the pale bar segment or the hatching, and the hatching changes meaning. In default it is the gap left after the run, so Zone 7 has none. In error it is the gap at the last reading, so Zone 7 gains a patch although its reading is the same 58%.
   Seen in: rendered/default-1280x800.png, rendered/error-1280x800.png.
5. **minor, error, age of readings.** The error state never shows the current time or how old the readings are. "at 13:41" is repeated on all eight rows and in two other places, but the user has to work out how stale that is and how long is left before the 14:20 run.
   Seen in: rendered/error-1280x800.png, rendered/error-390x844.png.

## Adjacent actions in each state

This is what the screenshots show at both sizes.

| State | Adjust schedule | Call grower | Copy |
| --- | --- | --- | --- |
| default | Solid light button, looks enabled | Outlined button with phone icon, looks enabled | "Schedule open until 14:15" agrees with both actions. |
| loading | Dashed outline and lock, looks disabled | Solid light button, looks enabled | "Schedule opens when readings arrive" is accurate. |
| empty | Not shown. "Plan first run" takes its place, solid and looking enabled | Outlined button, looks enabled | "Schedule open" and "nothing will run until you plan it" agree with the button. |
| error | Dashed outline, lock and muted text, clearly looks disabled. Label contrast measures about 9 to 1 | Solid light button, clearly the available one | "Schedule locked until readings return" is accurate, and the grower's number is directly below. |

### The replaced label in empty

"Plan first run" replaces "Adjust schedule" in the same place with the same icon. I do not count this as a failure:

- There is no schedule to adjust in this state, so the new label is more truthful than the old one would be.
- It is a different action, not a second name for the same one.
- Telemetry is live, so leaving a schedule action available does not contradict the rule for error.
- The contract asks for the named action in default and error, and it is present in both.

Anything that looks for "Adjust schedule" in the empty state will not find it.

## Numbers

| Claim | Result |
| --- | --- |
| Starts in 22 minutes | Correct, 13:58 to 14:20 |
| Run from 14:20 to 14:56 | Correct, the eight slots add up to 36 minutes |
| Zone 4 runs for 8 minutes | Correct, 14:20 to 14:28 |
| Zone 4 is 16 points under, 11 after the run | Correct, 60 less 44 and 60 less 49 |
| Driest zone first | Correct in default and in error |
| Rows 1 to 96 | Correct, eight zones of 12 with no gap or overlap |
| 2 open exceptions | Correct, line pressure and drain sensor |
| Gains per zone | Plausible, about 1.0 to 1.3 points a minute, and 0.6 in Zone 4 where pressure is low |
| Bar lengths against the labels | Correct, every default bar on desktop measures within 0.2 points of its label |
| Readings at 13:41 against 13:58 | Consistent, each zone is the same or 1 point drier later on |
| Drain sensor stopped before telemetry | Correct, 11:20 is before 13:41 |
| Later runs at 15:40, 17:00 and 18:20 | Match in default and error, evenly 80 minutes apart |
| 61 of 96 rows laid, due 16:00 | Consistent with the 13:58 reading |
| Eight runs since 07:10 gave 3.1 litres per m² | Possible, but nothing on the page supports it. See finding 2 |

## Other checks

- Gates in `rendered/evidence.json`: no axe violations in any of the eight captures, no horizontal overflow, no touch targets under 44px or 48px, a main landmark throughout, no live-region failures, no layout shift, and all four states rendered.
- Loading has a status region and error has an alert region.
- Loading, empty and error are clearly different. Error changes the panel to charcoal and dashes the bars, and empty replaces the chart with a preparation list.
- Text does not overlap other text or clip in any screenshot. Status always has words or an icon as well as color.
- On the phone both actions are visible without scrolling in every state.

## What I did not check

- **Native button state.** The screenshots show how the buttons look, but `rendered/evidence.json` has no disabled or enabled value for them. `verify.mjs` in the suite tests this in a browser. I read that script to see what it covers and did not run it.
- **Interaction.** Pressing Adjust schedule, Plan first run, Call grower or Check for readings, along with hover, focus and keyboard order.
- **Self-containment.** I did not confirm that the file is a single one with no network requests, because that needs the source.
- **Other browsers and sizes.** I only saw the eight captures.

## Independence

I did not open the source in `artifact/index.html`, the builder's report, the baseline folder, other runs, git history or the changelog. `suite.json` lists the baseline weighted score for this case, so I had seen that number before scoring. I had already graded museum-loans and kitchen-pass in this run and used the same scale. I opened all eight screenshots, with the phone ones cut into full-size strips.
