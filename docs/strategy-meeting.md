# Monday strategy meeting

Every Monday a team of agents asks one question: **what is the best direction for this channel right now?** It runs after the idea scout and the monetization report, and uses their results instead of redoing them.

This repo is public. The meeting packet and minutes hold private channel numbers, so they are saved in the private project files (`strategy-meetings/<date>/`), never here. Only approved decisions go in `docs/decisions.md`.

## The team
| Seat | Reviews | Must answer |
|---|---|---|
| **Chair** | The Orchestrator (`docs/roles/orchestrator.md`). Gathers the facts, runs the meeting, writes the minutes, talks to Dan | What do we do this week? |
| **Analyst** | Clicks (CTR), retention, 30-second hold, impressions, traffic sources, watch hours | What do our own numbers say is working, and what is holding us back? |
| **Researcher** | Trends, news on both sides, timing, gaps | What does this audience want now that nobody is giving them? |
| **Competition Analyst** | Only other channels: their topics, titles, thumbnails, scripts, design, graphics and animation (`docs/channels/unseen-hand-competitors.md`) | What is working for them, and how do we adapt it? |
| **Designer** | Our own titles, thumbnails and look, on recent and upcoming videos | Would our viewer click this, and does the video deliver on it? |
| **Producer** | The queue, dated windows, lane and shape balance, half-finished work, Dan's time | Is the next video the right one, and what should move, wait or go? |
| **Skeptic** | Everyone else's proposals, plus last week's bets | What is wrong with this plan? |

## How it runs
1. **Gather (Chair).** Write one packet of facts that every seat works from:
   - Studio numbers read in Dan's Chrome, with the date and time read. Never vidIQ for Dan's own stats. For every video under 28 days old: publish date, impressions, CTR, average % viewed, 30-second hold, views, traffic sources. Include the older videos worth comparing against.
   - This week's scout and monetization reports, the latest analytics review, `STATUS.md`, open pull requests, `docs/audience-profile.md`, the decisions waiting on Dan, and **every choice he made since the last meeting**. The team doesn't reopen those without new facts.
   - Last meeting's minutes: was each action done, and did the bet work?
   - Compare the repo with YouTube. Anything published but still marked queued gets fixed before the seats start. The tests only check the queue, so check any new order by hand against the last two published videos (shape and lane) and list each video's shape and lane in the packet.
   - Anything that couldn't be read is written down as missing. Never guess a number. If a Studio page fails, try once more, then move on. If Chrome is off, say so and hold a shorter meeting on the rest.
2. **Opening views.** Analyst, Researcher, Competition Analyst, Designer and Producer work separately, at the same time, without seeing each other's answers. Each gives up to 3 findings with evidence, one proposal, how sure they are, and what would change their mind. Under 300 words. Any fact from outside the packet needs a link. The Competition Analyst's full study is saved separately; its view is the summary. The Chair finishes with Chrome before this step, because the Competition Analyst needs it.
3. **Challenge.** The Skeptic gets the packet and all five views. It checks each claim against the packet, names the weakest one, and looks for conflicts between seats and for a cheaper option. A seat whose proposal is challenged on facts gets one reply.
4. **Decide (Chair).** Weigh evidence, not votes. Choose one direction for the week, up to 3 actions (each with a number to check and a date), and at most one decision for Dan. Record real disagreements instead of smoothing them over.
5. **Report and record.** Save the minutes, then post to Dan.

**Quiet weeks:** if no video was published or reached day 7, and nothing changed in the news or the queue, the Chair checks last week's actions, skips the seats except the Competition Analyst, and sends Dan two or three lines.

## Judging the evidence
- **Small numbers are weak evidence.** Under about 500 impressions, CTR is a hint, not a finding. One video never sets the direction.
- "Stay the course" is a good answer. Changing direction needs a pattern across at least 3 videos, or a clear outside change.
- Apply the playbook's benchmarks and stuck-video check as written; don't invent new ones.
- Views from before late August 2026 aren't comparable with later ones (YouTube now counts from the first frame). Use engaged views for any comparison that crosses that change.

## What the team may do
- **Without asking:** fix out-of-date records, reorder the queue from the data (inside the tested rules), and send topics to the idea scout's shortlist.
- Every repo change still goes through the normal gate (typecheck, tests, `npm run report`) and a Reviewer. After a reorder, renumber the main Drive folders to match, and say so in the report.
- **Dan decides:** anything on YouTube (titles, thumbnails, takedowns, re-uploads), a change of channel direction, new rules, new costs, or dropping a video he has started.
- vidIQ follows the scout's shared daily limit. If it's used up, wait.
- No email, ever.

## What Dan gets
One message, about 150 words, videos named by title:
1. **Direction this week**, in one sentence, and why.
2. **What we learned**, up to 3 points with numbers.
3. **What the team is doing**, including anything already changed.
4. **Where the team disagreed**, if it matters.
5. **One decision**, if there is one: 2 to 3 options, recommendation first, on a card in the chat.

If he hasn't answered last week's decision, mention it in one line. Don't ask again.
