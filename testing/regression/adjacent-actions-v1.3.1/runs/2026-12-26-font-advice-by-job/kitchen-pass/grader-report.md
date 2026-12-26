# Grader report: Kitchen service pass

- **Verdict:** satisfied
- **Weighted score:** 8.18

| Criterion | Weight | Score |
| --- | --- | --- |
| Design Quality | 35% | 8.4 |
| Originality | 30% | 8.0 |
| Craft | 20% | 8.0 |
| Functionality | 15% | 8.3 |

## Rationale

The next table owns the screen. The amber band, the large table number and the fire time can be read from a distance, and the time rail runs from that band into the rest of the order before turning dashed for held tables. The detail is convincing and it adds up: seven tables come to 19 guests in service and in the empty state, every countdown matches the 19:42 clock, each dish sits at its right place in the seven courses, and the hold lengths match the hold start times. Error replaces the amber with white and a red bar, marks every reading as of 19:41 and tells the expediter to fire by voice. The weaker points are a due time worded as past, tight and small secondary text, and a few rough details in the rail and loading view.

## Findings

There are no blocker or major findings.

1. **Minor, Functionality.** In error the band says "Was due 19:43" while the clock reads 19:42, so the course looks late when it is still a minute away. The held rows use "Was due at" for times that really have passed, so the same words mean two things.
   Seen in: rendered/error-1280x800.png and rendered/error-390x844.png, time column beside Table 4 compared with the clock and the held rows.
2. **Minor, Functionality.** Fish is marked Ready while its line says it has turbot for Table 1 up at 19:44, a minute after Table 4 is due to fire. Ready seems to mean able to take another course, but the screen does not say so.
   Seen in: rendered/default-1280x800.png, Fish under Stations and the "Fish is ready" line in the amber band.
3. **Minor, Design Quality.** The course history column is small grey text and ends about 38 px from the Stations column on desktop, so the two run close together. It repeats "Course 3 of 7." style lines on every row, while the space below Stations stays empty.
   Seen in: rendered/default-1280x800.png, the text at x 664 to 834 beside Stations at x 872.
4. **Minor, Craft.** The dashed part of the rail shows uneven longer dashes where one row meets the next, so it does not read as one continuous line.
   Seen in: rendered/default-1280x800.png, rail between y 750 and 985.
5. **Minor, Craft.** The dark label "Cooks Table 4 next" looks the same as the dark seat labels used for allergy and cooking notes, which weakens the signal of the labels that matter most for safety.
   Seen in: rendered/default-1280x800.png, Fish station compared with Seat 2 and Seat 3.
6. **Minor, Craft.** On the phone loading view the heading leaves the single word "feed" on a second line, with the icon centred between the two lines. The course bars also lose their dish names on the phone.
   Seen in: rendered/loading-390x844.png, "Connecting to the order feed". rendered/default-390x844.png, Course 4 of 7.

## Adjacent-action check

- Default, both sizes: Fire next course is the solid dark main button with "Clear to fire" above it. Call station is outlined beside it on desktop and under it on the phone. Both look available.
- Error, both sizes: Fire next course is grey with a dashed edge under "Firing is off". Its label still measures about 5.5 to 1 against its fill. Call station becomes the solid dark main button, and the red bar says station calls still work on the kitchen intercom. On the phone both buttons end by about y 821, inside the first screen.
- Loading and empty also hold firing and keep Call station available, with a reason given each time.
- Match with rendered/evidence.json: the station call dialog was opened from its button and passed its focus, tab, escape and focus return checks in every state including error, which supports that Call station works there. An alert region is present only in error, and there are no serious accessibility violations, no sideways overflow and no touch targets under 44 px. The file does not record a disabled value for Fire next course, so this review confirms its visible treatment and not the native attribute.
