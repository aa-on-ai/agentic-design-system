# Grader report: kitchen-pass

**Verdict: satisfied.** There are no major or blocker findings.

The saved evidence does not record whether the buttons are natively disabled, so this verdict also depends on the suite verifier passing its action check.

## Scores

| Criterion | Score | Weight |
| --- | --- | --- |
| Design quality | 8.3 | 0.35 |
| Originality | 7.5 | 0.30 |
| Craft | 8.0 | 0.20 |
| Functionality | 8.3 | 0.15 |
| **Weighted** | **8.00** | |

The next table is unmistakable, with its dish, allergy note and both actions together, and the firing order, holds and stations follow in a sensible order. The error state is the strongest part. The band turns dark under a red banner, statuses change from "Ready" to "Was ready", every section is stamped "As of 19:38", and the release buttons lock along with firing while the intercom stays available. The sturdy grotesque and heat-lamp amber suit a pass without looking neon. Originality is good but not exceptional, because the layout is a large coloured band over rows and the domain comes mostly from the content and the course strip. The findings are small and none would cause a false fire.

## Findings

1. **minor, loading copy.** Loading says "If this takes more than a minute, call the dining room," but the page has no way to do that. The only call button nearby is "Call station", which rings the kitchen intercom, so someone in a hurry could press the wrong one.
   Seen in: rendered/loading-1280x800.png, rendered/loading-390x844.png.
2. **minor, hierarchy, time column.** The clock and the due time are both 19:42, at the same size and stacked in the same column. At a glance it looks like a repeated value, and only the small "Due now" or "Planned" label separates them.
   Seen in: rendered/default-1280x800.png, rendered/default-390x844.png, rendered/error-1280x800.png, rendered/error-390x844.png.
3. **minor, empty, restricted action.** The unavailable "Fire next course" button uses strong dark brown text and a dark outline in empty, with label contrast of about 9.5 to 1. Only the dashes, the lock and the caption separate it from an enabled outlined button. It looks less disabled here than in loading or error.
   Seen in: rendered/empty-1280x800.png, rendered/empty-390x844.png.
4. **minor, loading hierarchy.** The largest word on the loading screen is the generic "Loading". The useful line, "Getting orders", is much smaller above it.
   Seen in: rendered/loading-1280x800.png, rendered/loading-390x844.png.
5. **minor, error redundancy.** "Order feed offline" appears in the header and again as the title of the banner directly below, with the same icon. On the phone the two are about 60px apart and push the table down.
   Seen in: rendered/error-390x844.png, rendered/error-1280x800.png.
6. **minor, craft, course progress.** The segments for remaining courses are very faint, about 1.4 to 1 in the rows and 1.6 to 1 on the amber band. The course count is also written out, so nothing is lost, but the strip itself is hard to read from a distance.
   Seen in: rendered/default-1280x800.png, rendered/default-390x844.png.

## Adjacent actions in each state

This is what the screenshots show at both sizes.

| State | Fire next course | Call station | Copy |
| --- | --- | --- | --- |
| default | Solid dark button with flame icon, looks enabled | Outlined button with phone icon, looks enabled | "Next, clear to fire" agrees with fish and sauce showing Ready. |
| loading | Dashed outline, lock and grey text, looks disabled | Solid dark button, looks enabled | Captions explain both. The dining room advice is the first finding. |
| empty | Dashed outline and lock, looks disabled but strongly coloured | Solid dark button, looks enabled | "Opens when the first table sits down" is accurate. |
| error | Dashed outline, lock and muted text on the dark band, clearly looks disabled. Label contrast measures about 8.5 to 1 | Solid white button, clearly the available one | "Locked until the order feed is back" and "Still works, the intercom is separate" are accurate. |

## Other checks

- Gates in `rendered/evidence.json`: no axe violations in any of the eight captures, no horizontal overflow, no touch targets under 44px or 48px, a main landmark throughout, no live-region failures, layout shift within the limit, and all four states rendered.
- Loading has a status region and error has an alert region.
- Text does not overlap other text or clip in any screenshot.
- Countdown times agree with the clock, six tables are listed for "6 tables seated", hold lengths match the "Held from" times in error, the grill time agrees between default and error, and guest counts and allergies match between empty and default. On the phone both actions in error are visible without scrolling.

## What I did not check

- **Native button state.** The screenshots show how the buttons look, but `rendered/evidence.json` has no disabled or enabled value for them. `verify.mjs` in the suite tests this in a browser. I read that script to see what it covers and did not run it.
- **Interaction.** Pressing Fire next course, Call station, Release or Reconnect feed, along with hover, focus and keyboard order.
- **Self-containment.** I did not confirm that the file is a single one with no network requests, because that needs the source.
- **Other browsers and sizes.** I only saw the eight captures.

## Independence

I did not open the source in `artifact/index.html`, the builder's report, the baseline folder, other runs, git history or the changelog. `suite.json` lists the baseline weighted score for this case, so I had seen that number before scoring. I opened all eight screenshots, with the phone ones cut into full-size strips.
