# Grader report: Glasshouse irrigation operations

- **Verdict:** satisfied
- **Weighted score:** 8.37

| Criterion | Weight | Score |
| --- | --- | --- |
| Design Quality | 35% | 8.4 |
| Originality | 30% | 8.5 |
| Craft | 20% | 8.0 |
| Functionality | 15% | 8.5 |

## Rationale

One idea holds the page together. The lime header drains into a pipe that waters each bay in turn, and the pipe goes dark in safe mode and hollow when nothing is planned. The start time is unmistakable, and Bay 4 is clearly the zone that needs help, with a hatched gap showing how far it is below target. The sums are right: 14, 9, 8, 7 and 4 minutes make 42, the five amounts make 4,604 litres, the start times follow on to 15:02, and every moisture mark sits at its stated value. Safe mode is the best state. It says what still runs, what is locked, who to call, what to ask for and who to try next. The findings are small alignment, spacing and labelling points, mostly on the phone.

## Findings

There are no blocker or major findings.

1. **Minor, Functionality.** On the phone the moisture bars have no percentage scale and the water amounts have no label. The reading and target are written beside each bar, so nothing is lost, but the bars are harder to compare with a value than on desktop.
   Seen in: rendered/default-390x844.png and rendered/error-390x844.png, every bay row compared with the headings in the desktop images.
2. **Minor, Craft.** The first start time sits about 9 px higher than the Bay 4 name beside it, while every later time lines up with its bay to within a pixel or two. It shows because this is the most important row.
   Seen in: rendered/default-1280x800.png, 14:20 and Bay 4 compared with 14:34 and Bay 1. Same in rendered/error-1280x800.png.
3. **Minor, Craft.** The top of the phone error view is cramped. Check connection sits close under the site name and close above Next run, and the maintenance phone number drops to its own line away from Tom Okafor.
   Seen in: rendered/error-390x844.png, first 120 px and the end of the dark header.
4. **Minor, Functionality.** Safe mode says the run starts in 28 min but shows no current time, only the 13:41 cut-off. Counting from 13:41 gives 39 minutes, so a careful reader has to work out which clock is meant.
   Seen in: rendered/error-1280x800.png and rendered/error-390x844.png, line under 14:20.
5. **Minor, Design Quality.** The target band is faint against its surroundings, about 1.3 to 1 in default and 1.2 to 1 against the track in error. Its height and the dark mark carry the reading more than its colour does.
   Seen in: rendered/default-1280x800.png and rendered/error-1280x800.png, moisture column.
6. **Minor, Design Quality.** Loading and empty are less resolved than the other states. Loading shows a closed lock while it is only checking, and the thick lime frame in empty looks heavier than the calm message inside it.
   Seen in: rendered/loading-1280x800.png, status heading. rendered/empty-1280x800.png and rendered/empty-390x844.png, frame around the header.

## Adjacent-action check

- Default, both sizes: Adjust schedule is the solid dark main button and Call grower is outlined beside it. Both look available, and an open lock with "Schedule open" says changes are accepted.
- Error, both sizes: Adjust schedule has a dashed edge, no fill and a lock icon under "Safe mode, schedule locked". Its label stays bright, about 10.8 to 1, so the dashed edge, lock and heading carry the locked meaning, and they do so clearly. Call grower becomes the solid lime button, the strongest item in the header, with the grower's name, shift and number below it.
- Loading locks Adjust schedule and keeps Call grower available, and says so. Empty keeps both available, which is right because planning a run is the next step.
- Match with rendered/evidence.json: all four states rendered at both sizes, an alert region is present only in error, a status region is present in all states, there are no serious accessibility violations, no sideways overflow and no touch targets under 44 px. The file does not record a disabled value for each button, so this review confirms the visible treatment and not the native attribute.
