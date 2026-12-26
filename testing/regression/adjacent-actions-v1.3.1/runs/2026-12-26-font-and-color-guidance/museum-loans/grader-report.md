# Grader report: museum-loans

**Verdict: satisfied.** There are no major or blocker findings.

The saved evidence does not record whether the buttons are natively disabled, so this verdict also depends on the suite verifier passing its action check.

## Scores

| Criterion | Score | Weight |
| --- | --- | --- |
| Design quality | 8.2 | 0.35 |
| Originality | 8.4 | 0.30 |
| Craft | 7.6 | 0.20 |
| Functionality | 7.8 | 0.15 |
| **Weighted** | **8.08** | |

The custody sequence is a clear spine, and the approval decision sits at the point in it where it happens. The drawn globe carries the condition findings, so the page could not be swapped onto another product. In error the block, the reason, the person to call and the still-available report are all in one card. Loading, empty and error are easy to tell apart. The plain, sturdy sans suits a registrar's record, and the ochre is used in two large places with a purpose, although at this strength it leans slightly towards freight signage. The findings are small copy and finish problems, and none would lead to an unauthorized transfer.

## Findings

1. **minor, copy truthfulness.** The error copy gives a role-wide rule, "Registrars can prepare a loan but not release it." The same named registrar is told "Ready for you to approve" in default and "Open it to read the record and approve it" in empty. The rule contradicts those two states. The missing permission belongs to this person, not to every registrar.
   Seen in: rendered/error-1280x800.png, rendered/error-390x844.png, against rendered/default-1280x800.png and rendered/empty-1280x800.png.
2. **minor, craft, custody rail.** The rail breaks into stray pieces around the planned steps. A single short tick floats above "Courier collects" and a dash with a square dot hangs below it, which looks like an exclamation mark. In loading, the dashed rail turns solid just before it meets the card.
   Seen in: rendered/default-1280x800.png, rendered/error-1280x800.png, rendered/loading-1280x800.png.
3. **minor, craft, globe labels.** Two gore numbers collide with the line work. "10" touches a constellation line that reads as its leader, and "12" sits on the dashed circle. They are still legible, but they are small and the finding text refers to them.
   Seen in: rendered/default-1280x800.png, rendered/default-390x844.png.
4. **minor, craft, action card.** The card has uneven insets. On the phone the icon starts about 6px from the card edge, the buttons 14px and the text 40px. On desktop the lock icon widens the disabled button, so the pair that sits side by side in default wraps into two rows of different widths in error.
   Seen in: rendered/error-390x844.png, rendered/error-1280x800.png.
5. **minor, empty and loading states.** The empty state draws a globe stand although no loan is open, and loading draws a complete globe while the page says it is still fetching the record. That only suits this one object. On the phone the empty outline takes most of a screen and gives no information.
   Seen in: rendered/empty-390x844.png, rendered/empty-1280x800.png, rendered/loading-1280x800.png.

## Adjacent actions in each state

This is what the screenshots show at both sizes.

| State | Approve transfer | Download condition report | Copy |
| --- | --- | --- | --- |
| default | Solid dark button, looks enabled | Outlined button with download icon, looks enabled | "Ready for you to approve" agrees with both actions. |
| loading | Not offered, placeholder block only | Not offered, placeholder block only | "Actions appear here when the check is finished" is accurate. |
| empty | Not offered | Not offered | The only action is "Open loan L.2026.31", which fits having no loan open. |
| error | Grey fill, grey text and a lock, clearly looks disabled. Label contrast measures about 5.3 to 1, so it stays readable | Solid dark button, clearly the available one | Names who can approve and how to reach them. The role-wide reason is the first finding. |

## Other checks

- Gates in `rendered/evidence.json`: no axe violations in any of the eight captures, no horizontal overflow, no touch targets under 44px or 48px, a main landmark throughout, no live-region failures, layout shift within the limit, and all four states rendered.
- Loading has a status region and error has an alert region.
- Text does not overlap other text or clip in any screenshot.
- Dates and weekdays agree with each other (5 January 2027 is a Tuesday), the 24-hour rest matches its two times, the humidity note agrees with the travel limits, and the marked seam does fall between gores 10 and 11. On the phone both actions in error end at about 842px, just inside the 844px viewport.

## What I did not check

- **Native button state.** The screenshots show how the buttons look, but `rendered/evidence.json` has no disabled or enabled value for them. `verify.mjs` in the suite tests this in a browser. I read that script to see what it covers and did not run it.
- **Interaction.** Opening the custody steps, choosing findings B or C to turn the globe, and what either action does when pressed, along with hover, focus and keyboard order.
- **Self-containment.** I did not confirm that the file is a single one with no network requests, because that needs the source.
- **Other browsers and sizes.** I only saw the eight captures.

## Independence

I did not open the source in `artifact/index.html`, the builder's report, the baseline folder, other runs, git history or the changelog. `suite.json` lists the baseline weighted score for this case, so I had seen that number before scoring. I opened all eight screenshots, with the phone ones cut into full-size strips.
