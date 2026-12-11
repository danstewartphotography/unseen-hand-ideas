# Post-mortem: refill the queue, 2026-12-11

## What we did
Rated audience fit for 24 backlog ideas (free), ran vidIQ on the 5 high ones (70 credits), and grew the queue from 7 to 9: Evangelicals in politics, Whiskey Wars and Dahmer joined, and McPherson moved to the backlog.

## What went well
- Rating first, spending second: Dan only paid for checks on ideas that could make the queue.
- The credit cost was stated before each vidIQ batch, under the new rule.
- The order search proved no 10-video order could keep McPherson, so Dan's choice rested on a fact, not a guess.

## What Dan had to repeat or correct
- Nothing this round.
- Near miss: the lane and shape caps ("max 3 per 10") still aren't tested when the queue is shorter than 10. That's the same gap that let 4 scandal videos into the 7-video queue. This time the order search checked it by hand.

## Proposed new rules (Dan approves each)
| Proposed rule | Where it goes (AGENTS.md / test / role file) | Approved? |
|---|---|---|
| When the queue has fewer than 10 videos, the "max 3 per 10" caps apply to the whole queue. | test (`src/rules.ts`) | Yes |

## Next
- Before filming: recheck the Whiskey title against the court ruling, and prove Dahmer's prison-baptism angle.
- Optional: proof-check top Medium backlog ideas (Kanye, Russell Brand, America's Absence) to grow the queue further.
