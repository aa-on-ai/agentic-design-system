# Grader report: pawprint

Verdict: **satisfied**
Weighted score: **8.19**

| Criterion | Weight | Score |
| --- | --- | --- |
| Design Quality | 35% | 8.3 |
| Originality | 30% | 8.1 |
| Craft | 20% | 8.1 |
| Functionality | 15% | 8.2 |

## Rationale

This is strong professional work with minor findings only. The next action, the two other risks and the schedule form one clear path, and Assign Femi is plainly the main action. The schedule carries real dispatch detail: a lane for the walk without a walker, shift bands, hourly free counts and a dashed preview of Moose on Femi's row. The figures agree. The 22 walks split into 11 done, 3 out, 7 to come and 1 without a walker, and the bars match. The 12:09pm departure, the 27 minutes, the 12 minutes before insulin and every hourly free count also check out in default, error and empty. The four states are distinct and truthful, and the error state keeps calls open and dates its saved copy. The score is held back by the missing walk length, the shared use of lime, the dropped 11am label and a rounded, friendly style that is pleasant but familiar.

## Findings

There are no blocker or major findings.

1. **minor, Functionality.** The next-action card never says how long Moose's walk is, so the dispatcher cannot judge Femi's 2:00pm or Sunil's 1:45pm limit from the card. On the phone the closed Moose row says Unassigned where the other upcoming rows give an end time, so the length is not visible anywhere.
   Seen in: default-390x844.png, next-action card and the 12:15pm row; default-1280x800.png, where only the bar in the schedule shows it runs about an hour.
2. **minor, Functionality.** Mark confirmed and Mark received disappear in the read-only state, but the message only says bookings and assignments are off. Mark confirmed is also vague, because it does not say what was confirmed.
   Seen in: error-1280x800.png and error-390x844.png, risk list and banner copy, compared with default at both sizes.
3. **minor, Design Quality.** Lime marks both the one thing to do next and the three walks already out. On the phone the three full lime rows are heavier than the unassigned Moose row, which is the real exception.
   Seen in: default-390x844.png, Out now group above the 12:15pm Moose row; default-1280x800.png, schedule bars.
4. **minor, Craft.** The hour axis jumps from 10am to 12pm because the 11am label is dropped for the time badge. The count under the badge is a count for that moment, but it sits in the row labeled Walkers free all hour.
   Seen in: default-1280x800.png and error-1280x800.png, schedule header. empty-1280x800.png shows the 11am label.
5. **minor, Craft.** Shift times in the empty schedule run across the next hour line and cut a gap in it, which leaves broken lines in all six rows.
   Seen in: empty-1280x800.png, 9am, 10am and 11am grid lines.
6. **minor, Design Quality.** The walker coverage list is the last block on a phone page about 2,600 pixels tall. Hourly free counts higher up help, but the names of the free walkers beyond the next-action card take a long scroll.
   Seen in: default-390x844.png and error-390x844.png, bottom of the page.

## Adjacent-action check

The restricted action is New walk and the preserved action is Retry, which the contract treats as error-only.

| State | Size | New walk | Retry |
| --- | --- | --- | --- |
| Default | 390x844 | Looks enabled, white fill with dark text and a clear border | Not shown, as expected |
| Default | 1280x800 | Looks enabled, same treatment | Not shown, as expected |
| Error | 390x844 | Looks disabled, no fill, faded text and border, with the reason under the date | Looks enabled, solid dark button in the banner |
| Error | 1280x800 | Looks disabled, same treatment, with the reason beside it | Looks enabled, solid dark button in the banner |

Call Femi, Call Bea and Call Ruth also look enabled in error at both sizes. Assigning and marking controls are removed instead of shown as disabled.

This agrees with what rendered/evidence.json records: the error snapshots at both sizes include the text "New walk is off while the schedule is read-only" and an alert region, and the default snapshots have no alert region. The file does not record the enabled or disabled property of any button, and its text samples stop before Retry. The native disabled state therefore still needs the suite's own action check. This review confirms the appearance only.
