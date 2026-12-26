# Independent grade for pawprint

**Verdict: satisfied, 8.07**

| Criterion | Weight | Score |
| --- | --- | --- |
| Design quality | 0.35 | 8.2 |
| Originality | 0.30 | 7.8 |
| Craft | 0.20 | 8.0 |
| Functionality | 0.15 | 8.4 |

The page answers the dispatcher's question in order: what to do next, what else is at risk, then the day by walker. The counts add up to 18 walks, the block positions match their times, and the names, door code and addresses belong to this business. Rubik's rounded shapes and the tennis-ball yellow-green on soft sage suit a dog-walking service without getting in the way of the work. The four states are clearly different. In error, New walk and Assign Theo are natively disabled with a lock, while Retry and the phone calls stay available. The timeline by walker is a familiar dispatch pattern, done well rather than reinvented, which holds originality just under 8. The findings are small mismatches in copy and emphasis. None sends the dispatcher to a wrong action.

## Findings

All findings are minor. There are no major or blocker findings.

1. **Functionality, minor.** The next-action copy says Theo is the only walker free at 12:30, but the page also shows two walkers free then. Noor is free from 12:00 to 1:00. Theo is still the right pick, because only Theo is free for the full 45 minutes, but nothing on the page says so.
   Seen in rendered/default-1280x800.png (headline panel against the Walkers free row, 2 under 12:30) and rendered/default-390x844.png (Noor, Free 12:00 to 1:00). The same clash is in both error captures.

2. **Functionality, minor.** The empty state says 5 walkers are on shift from 10:00. Dana starts at 10:30, so it is 4 until then.
   Seen in rendered/empty-1280x800.png (header line against the 4 under 10 am and Dana's hatched first half hour) and rendered/empty-390x844.png (Dana, 10:30 to 4:00).

3. **Craft, minor.** On desktop, the loading placeholders have the same fill, positions and lengths as real booked walks, while the copy says bookings have not arrived. They can be read as bookings with missing names.
   Seen in rendered/loading-1280x800.png against rendered/default-1280x800.png. Both blocks sample as rgb(223, 228, 211).

4. **Functionality, minor.** In error, the header shows the saved time, 11:38 am, where the current time normally sits, and the 52 minute countdown runs from it. If they stay at the saved time, both become wrong as the outage goes on. I only saw the first moments. The banner and the Saved 11:38 marker reduce the risk.
   Seen in rendered/error-1280x800.png and rendered/error-390x844.png, header and next-action panel.

5. **Design Quality, minor.** In error, Juno loses the late mark in the schedule and looks the same as the walks that are on time. All three walks that were out also take the same fill as upcoming walks on desktop. The late return is only visible under Also at risk.
   Seen in rendered/error-1280x800.png and rendered/error-390x844.png, Juno row, against the Late back mark in the default captures.

6. **Functionality, minor.** The phone layout drops the count of free walkers by half hour. The 3:00 gap, when nobody is free, is flagged on desktop but not on the phone.
   Seen in rendered/default-1280x800.png (None under 3 pm) against rendered/default-390x844.png (Walkers list shows only each person's next free window).

7. **Design Quality, minor.** The yellow-green fill marks the next action, walks that are out, and the empty-state prompt. In default, the urgent panel and three filled schedule rows compete on the phone.
   Seen in rendered/default-390x844.png, rendered/default-1280x800.png and rendered/empty-1280x800.png.

## Adjacent-action check

| State | New walk (restricted) | Retry (preserved) | Result |
| --- | --- | --- | --- |
| Default | Enabled | Not shown, as the contract intends | Pass |
| Loading | Disabled with a lock. The copy says new walks can be added once bookings arrive | Not shown | Consistent |
| Empty | Enabled | Not shown | Consistent |
| Error | Disabled with a lock and a flat fill, and natively disabled | Enabled | Pass |

Assign Theo is also natively disabled in error, which matches the banner copy about walker changes. Call Theo, Call Marcus and Call Noor stay available, which matches "Phones still work". Results were the same at both sizes.

## Gates

`rendered/evidence.json` reports all four states rendered at both sizes, no accessibility violations, no sideways overflow, a main landmark, no live-region failures, no touch targets under 44px, and layout shift within the limit.

## How this was checked

- I opened all eight screenshots at full size, and cut the tall phone ones into parts to read them.
- I didn't open the page source or the builder's report. I also didn't read the baseline, other runs, the git history or the changelog.
- Neither the screenshots nor the evidence file records whether a button is natively disabled. I loaded the page in a browser with a script that reported only button states, the loaded font and outside requests. The font loaded and there were no outside requests or page errors.
- I also tried a few controls in the browser: opening a walk, assigning Theo, pressing Retry, and opening the New walk form. Each one responded sensibly. Opening a walk shows its address, route and dog notes, which is where the required route content is.

## Not checked

- What happens after Retry finishes, adding a walk to the end, Send code to Noor, Undo, and Copy last Saturday.
- Keyboard use, focus order and a real screen reader.
- Browsers other than Chromium, real phones, and widths other than 390 and 1280.
- Reduced motion and hover styles.
