# Grader report: Museum loan registrar

- **Verdict:** satisfied
- **Weighted score:** 8.29

| Criterion | Weight | Score |
| --- | --- | --- |
| Design Quality | 35% | 8.3 |
| Originality | 30% | 8.3 |
| Craft | 20% | 8.0 |
| Functionality | 15% | 8.6 |

## Rationale

The page answers the registrar's question first: what the object is, whether it can be approved and what else can be done. The custody chain then runs as one spine, split by who is responsible, with the condition record placed at the step that produced it. The drawn globe is the standout. Its three lettered marks sit where the text says they are, beside Cassiopeia, below the tilted equator and at the north pivot. Dates, crate, seal, names and the count of three concerns agree in every place they appear, and the five hour drive plus 24 hour rest fits the 14:00 arrival check. The four states are truthful and easy to tell apart. The findings are about small legibility and layout details, so none of them blocks the result.

## Findings

There are no blocker or major findings.

1. **Minor, Design Quality.** The caption says white marks show each concern, but the stars, horizon ring and legs are white too, and the two lifted seams at A touch the end stars of Cassiopeia. They read as part of the constellation until the text is checked, more so on the phone where the drawing is small.
   Seen in: rendered/default-1280x800.png and rendered/default-390x844.png, globe drawing at mark A and the caption under it. The same drawing appears in both error images.
2. **Minor, Craft.** The error card loses some alignment. Its heading hangs to the right of the lock icon while the text under it starts at the card edge, and the taller card leaves a plain green gap of about 140 px under the object facts.
   Seen in: rendered/error-1280x800.png, card heading and the lower left of the green header.
3. **Minor, Craft.** A faint horizontal hairline crosses the white horizon ring at its left and right ends, a leftover join in the drawing.
   Seen in: rendered/default-1280x800.png, near x 395, y 983. Also visible at both sizes in the error images when enlarged.
4. **Minor, Functionality.** Approve transfer moves from first place in default to last place in error, below a new button. The new order is sensible and the locked button is explained, but a registrar who knows the first layout has to look for it again.
   Seen in: rendered/default-1280x800.png compared with rendered/error-1280x800.png, action card.
5. **Minor, Design Quality.** Some small icons do not say what they mean. A magnifying glass beside the travel clearance suggests search, and the repeated hourglass on all six loading steps fills in at its small size.
   Seen in: rendered/default-1280x800.png, second fact in the header. rendered/loading-1280x800.png, step markers.

## Adjacent-action check

- Default, both sizes: Approve transfer is the solid green main button and Download condition report is the outlined button beneath it. Both look available.
- Error, both sizes: Approve transfer is grey with a dashed edge, a lock icon and the line "Locked. Only someone with approval permission can use this." Its label still measures about 5.4 to 1 against its fill. Download condition report keeps the same outlined look it has in default, so it plainly still works. Ask Joost Verhage to approve becomes the main button and gives the registrar a valid next step.
- Loading locks both actions and says why. That is reasonable because the report has not been fetched yet. Empty shows neither action because no loan is open.
- Match with rendered/evidence.json: all four states rendered at both sizes, an alert region is present only in error, a status region is present in all states, there are no serious accessibility violations, no sideways overflow and no touch targets under 44 px. The file does not record a disabled value for each button, so this review confirms the visible treatment and not the native attribute.
