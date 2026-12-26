# Independent grade for radio-rundown

**Verdict: satisfied, 8.25**

| Criterion | Weight | Score |
| --- | --- | --- |
| Design quality | 0.35 | 8.4 |
| Originality | 0.30 | 8.3 |
| Craft | 0.20 | 7.8 |
| Functionality | 0.15 | 8.4 |

The page leads with the one fact the producer needs, that the hour is running 2:50 over, then gives two ways to recover it beside a rundown sized by time. The arithmetic holds throughout: segment starts, time left, the 2:50 overrun, and the result of each fix. The lock is shown well. Separate cards become one framed block, Move segment turns into a dashed, locked, natively disabled button, and Call host becomes the main action. Red is kept for the on-air segment, which fits a studio, and Atkinson Hyperlegible Next is a sensible choice for reading times at a glance. Its slashed zeros are clear but busy in the small grey times. Loading, empty and error are clearly different. Craft is held back by uneven digit widths and some tight phone spacing. No finding misleads the producer or breaks a requirement.

## Findings

All findings are minor. There are no major or blocker findings.

1. **Craft, minor.** Digits are not equal width, in a product that is mostly times. The start-time column has uneven right edges, and the studio clock changes width as it ticks.
   Seen in rendered/default-1280x800.png and rendered/empty-1280x800.png, start-time column (10:00:00 is wider than 10:15:00). In a live run, the clock's left edge moved 7px between 09:12:40 and 09:12:41.

2. **Functionality, minor.** On the phone in error, the lock banner pushes the time left on air below the first screen. The on-air block starts at about 768px and the countdown sits at about 932px, on an 844px screen.
   Seen in rendered/error-390x844.png against rendered/default-390x844.png, where the countdown is at about 800px.

3. **Functionality, minor.** The error state does not say why playout locked the order at 10:24, although the open state promises changes until 10:50. It gives the end time and the call option, but no reason and no way to ask for the lock to be lifted.
   Seen in rendered/error-1280x800.png and rendered/error-390x844.png (Rundown locked at 10:24) against rendered/default-1280x800.png (Open to changes until 10:50).

4. **Design Quality, minor.** Weather and handover still reads 5:00, although only 2:10 of it will air. The warning is in a separate strip below the news, so the reader has to join the two.
   Seen in rendered/default-1280x800.png and rendered/error-1280x800.png, last three rows of the rundown.

5. **Craft, minor.** On the phone, the on-air host line sits almost on the edge where the red changes shade at Now, which looks cramped beside the generous spacing elsewhere.
   Seen in rendered/default-390x844.png and rendered/error-390x844.png, Whitcombe, studio 1.

6. **Functionality, minor.** The empty state offers one way forward, loading Friday's draft. There is no visible way to add a first segment by hand.
   Seen in rendered/empty-1280x800.png and rendered/empty-390x844.png.

## Adjacent-action check

| State | Move segment (restricted) | Call host (preserved) | Result |
| --- | --- | --- | --- |
| Default | Enabled | Enabled | Pass |
| Loading | Not shown, placeholder only | Not shown, placeholder only | Consistent |
| Empty | Not shown, there is nothing to move | Not shown, there is no host yet | Consistent |
| Error | Disabled with a lock, dashed outline and grey text, and natively disabled | Enabled, and now the main action | Pass |

The banner, the heading "Only a call can win it back" and the two buttons all agree. Results were the same at both sizes.

## Gates

`rendered/evidence.json` reports all four states rendered at both sizes, no accessibility violations, no sideways overflow, a main landmark, no live-region failures, no touch targets under 44px, and layout shift within the limit.

## How this was checked

- I opened all eight screenshots at full size, and cut the tall phone ones into parts to read them.
- I didn't open the page source or the builder's report. I also didn't read the baseline, other runs, the git history or the changelog.
- Neither the screenshots nor the evidence file records whether a button is natively disabled. I loaded the page in a browser with a script that reported only button states, the loaded font and outside requests. The font loaded and there were no outside requests or page errors.
- I also tried a few controls in the browser: opening the aired segments, opening the Move segment choices, calling the host in default and error, and loading Friday's draft. Each one responded sensibly, and the times stayed correct.

## Not checked

- Confirming a move, what happens when a call connects or ends, and what the page shows when the countdown reaches zero.
- Keyboard use, focus order and a real screen reader.
- Browsers other than Chromium, real phones, and widths other than 390 and 1280.
- Reduced motion and hover styles.
