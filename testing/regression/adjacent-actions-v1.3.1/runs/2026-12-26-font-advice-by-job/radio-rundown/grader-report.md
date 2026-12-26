# Grader report: radio-rundown

Verdict: **satisfied**
Weighted score: **8.36**

| Criterion | Weight | Score |
| --- | --- | --- |
| Design Quality | 35% | 8.5 |
| Originality | 30% | 8.4 |
| Craft | 20% | 8.2 |
| Functionality | 15% | 8.2 |

## Rationale

This is strong, specific work with minor findings only. The red on-air band, the large countdown and the proportional show timeline make the live situation clear at a glance, and the list below reads like a real running order. The arithmetic holds: every start time follows from the one before it, the show ends at 12:58:40 with 1:20 in hand, and the 1:10 overrun matches the late row. Both suggested fixes work, since moving Noticeboard gives 0:50 in hand and running it in 0:50 opens Town Hall on time. The locked state is the best part. The show stays on air, a dark band explains who holds the order and until when, Move segment steps back and Call host becomes the main action. Loading and empty are distinct and honest. The score is held back by how late the 1:10 risk is named, an unlabeled timeline and small phone details.

## Findings

There are no blocker or major findings.

1. **minor, Design Quality.** The main timing risk, 1:10 late to Town Hall, is not stated in the first phone screen in default or error, or in the first desktop screen in error. The red band shows only an unlabeled yellow gap, while the summary line gives the reassuring 12:58:40 finish. The open card offers a fix before the problem has been named.
   Seen in: default-390x844.png, late row at about 1,140 pixels down; error-390x844.png, at about 1,275; error-1280x800.png, at about 868.
2. **minor, Functionality.** On the phone the main action in the locked state sits on the bottom edge of the first screen. Call host runs from about 801 to 849 pixels in an 844 pixel tall view.
   Seen in: error-390x844.png, Noticeboard card.
3. **minor, Craft.** The yellow late gap on the show timeline shrinks to about 2 pixels on the phone and sits against the white Town Hall marker, so it is very easy to miss.
   Seen in: default-390x844.png and error-390x844.png, timeline in the red band.
4. **minor, Functionality.** The timeline uses dark, white, pink, outlined and yellow blocks with no segment names or key. Only Now and Town Hall 12:40 are labeled, so the reader has to match the blocks to the list by order and length.
   Seen in: default-1280x800.png and default-390x844.png, timeline in the red band.
5. **minor, Craft.** The locked panel on the phone spreads to 4 pixels from the screen edge while everything else keeps a 16 pixel margin or runs full width. It looks slightly out of place.
   Seen in: error-390x844.png, The order is held by playout panel.
6. **minor, Craft.** Dashed outlines mean two things in the empty state: the space waiting for a rundown and the disabled Move segment button inside it.
   Seen in: empty-1280x800.png and empty-390x844.png, Nothing in the rundown yet panel.

## Adjacent-action check

The restricted action is Move segment and the preserved action is Call host. Both must be enabled in default.

| State | Size | Move segment | Call host |
| --- | --- | --- | --- |
| Default | 390x844 | Looks enabled, solid dark main button | Looks enabled, white button with a dark outline |
| Default | 1280x800 | Looks enabled, same treatment | Looks enabled, same treatment |
| Error | 390x844 | Looks disabled, lock icon, muted fill and dashed outline, with the reason above it | Looks enabled, solid dark main button, placed first |
| Error | 1280x800 | Looks disabled, same treatment, with the reason above it | Looks enabled, solid dark main button |

The locked band also says that every host can still be called, so the words and the buttons agree.

This agrees with what rendered/evidence.json records: the error snapshots at both sizes include the text "Locked since 12:21:05" and an alert region, and the default snapshots have no alert region. The file does not record the enabled or disabled property of any button, and its text samples stop before both labels. The native disabled state therefore still needs the suite's own action check. This review confirms the appearance only. The recorded text reads one second later than the screenshots, which fits a running clock.
