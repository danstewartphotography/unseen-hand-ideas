# Decision log

Newest at the bottom. What was chosen, and why.

## 2026-12-10: Project setup
- **Practice project:** move the Unseen Hand idea bank from Google Drive to GitHub. The channel is paused, so nothing breaks if we get it wrong.
- **One Markdown file per idea** in `ideas/`, with fields at the top (status, lane, title shape, proof, date window, Drive link). Agents read Markdown far more cheaply than Google Docs.
- **Imported from Drive** (`tools/import_from_drive.py`): Production Order (Nov 27), Idea Ranking (Nov 9), Upload Test Log, Audience Profile. 72 ideas: 20 published, 20 queued, 32 backlog/hold/skip. Duplicate category docs (Tubman, Joan of Arc) were merged into their queued versions. Nothing in Drive was changed.
- **Rotation rules as tests:** title shapes, lanes, title length, duplicates, date windows (`src/rules.ts`).
- **No app yet.** If Dan wants a screen later, it gets its own repo, uses Untitled UI, and only reads this one.

## Found during import
- **#32 and #33 disagree between sources.** The Production Order has #32 Elliot (shape E), #33 Kuhlman (D). The Upload Test Log has them swapped. We used the Production Order. Settled 2026-12-11, see below.
- **Published videos have no publish dates** in the log, so rotation checks only cover the queue for now.
- **#24 Saint Nicholas missed its Dec 6 window.** Per Dan's rule it moves to next year, which means rechecking #23 and #25's neighbors.

## Open questions for Dan
- Should the Upload Test Log (performance numbers) also move here, or stay in Google Sheets?
- Should we fill in publish dates for the 20 published videos, so rotation checks start from the last real upload?

## 2026-12-11: Missed Saint Nicholas window (Issue #1)
- **#24 "Sailors Stole the Real Santa's Bones"** missed Dec 6, 2026. Dan chose to park it in the backlog with a Dec 6, 2027 window, rather than put it at the end of the queue (the queue runs out long before Dec 2027, so it would have aired in spring).
- **#42 "A Catholic Priest Came Up With the Big Bang"** moved into slot 24. Same title shape (B), so nothing else had to move and every dated video kept its slot. All rotation tests pass.

## 2026-12-11: #32 vs #33 order (Issue #2)
- **Dan chose the Production Order:** #32 Elisabeth Elliot, then #33 Kathryn Kuhlman. The Upload Test Log is wrong on this.
- Swapping them would have put 4 Pulpit & Scandal videos in #23-#32, breaking the 3-in-10 lane rule.

## 2026-12-11: Framework labels for the queue (Issue #3)
- Researcher proposed, Dan approved "for now": 12 The Faithful, 7 The Fallen, 0 The Moral Secularist.
- Close calls Dan kept as proposed: Kuhlman (Fallen), McPherson (Fallen), Savonarola (Fallen), MLK (Faithful).
- The three labels aren't defined anywhere yet. Working meaning: Faithful = faith held or drove them; Fallen = a believer or church figure who fell; Moral Secularist = a non-religious person whose story turns on moral conviction.
- New test: every queued idea must have a label.

## 2026-12-11: Merging approved changes
- Dan chose: once he approves a change and the checks and Reviewer pass, the orchestrator merges it without a second yes. Added to `AGENTS.md`.

## 2026-12-11: Audience-fit ratings for the queue (Issue #4)
- Researcher rated against `docs/audience-profile.md`; Dan accepted: 6 high, 5 medium, 8 low.
- Judgment call: older *American* stories (McPherson, Tubman, Billy Sunday) rated medium, since every weak example in the profile is non-U.S.
- Ratings are judgment against the profile, not measured data. Dan wants low-fit or unproven videos dropped once the vidIQ proof check (Issue #5) is done.
- New test: every queued idea must have a rating.

## 2026-12-11: Proof checks and queue cut (Issues #5, #6)
- **Proof thresholds used** (21 vidIQ outlier searches, 105 credits): strong = 2+ on-topic results at 50K+ views and 3x+, one at 10x+; moderate = 1+ on-topic result at 30K+ and 2x+; weak = nothing that counts after discounting news, music compilations, podcasts and tiny channels.
- **Results:** Dylan strong; MLK/FBI, Swaggart (borderline), Billy Sunday moderate; Oral Roberts, Elvis, Elliot, Tubman weak.
- **New permanent rule from Dan:** low fit or weak/unchecked proof leaves the queue for the backlog. Added to `AGENTS.md` with a test.
- **Queue cut from 19 to 7**, Dan approved: McPherson, MLK/FBI, Kuhlman, Dylan, Swaggart, Mother Teresa, Billy Sunday (queue 23-29). 12 moved to backlog with lane/shape/labels kept.
- Swaggart kept despite borderline proof: topical after his July 2025 death and a new Netflix documentary.
- **Watch:** 4 of 7 queued are Pulpit & Scandal. The 3-in-10 lane cap will bite once the queue grows past 10.
- **Dates not checked against real calendar:** no upload cadence is recorded. MLK (by Jan 18) is slot 24; Billy Sunday (Mar 20-31) is last.

## 2026-12-11: Lane balance in the 7-video queue
- 4 of 7 queued are Pulpit & Scandal. Dan chose to leave it: new ideas will be slotted in between them. The existing 3-in-10 lane test catches it automatically once the queue reaches 10, so no test change.

## 2026-12-11: Missed date windows in the gate (Issue #8)
- The tests now fail if a queued idea's window has passed (Dan's time zone). Backlog misses stay as `STATUS.md` warnings so they don't block unrelated work.
- `docs/backlog-seed.md` deleted; its items are Issues #1-#7.
- Not done: a `window_start` for Saint Nicholas (mid-Nov 2027) to stop it airing early. Decide when it rejoins the queue.

## 2026-12-11: Audience fit for the backlog (Issue #16)
- Researcher rated all 24 unrated backlog/hold ideas (no vidIQ); Dan approved: 5 high, 12 medium, 7 low. Suggested lanes saved where missing.
- High: Evangelicals in American Politics, The Whiskey Wars, Jeffrey Dahmer's Fate, Ruby Bridges, Louis Zamperini. None is Pulpit & Scandal, which helps the queue's lane balance.
- Dan approved a vidIQ proof check on the 5 highs (~50-75 credits).

## 2026-12-11: Queue refilled to 9 (Issue #16)
- vidIQ on the 5 high-fit backlog ideas (14 searches, 70 credits): Evangelicals in politics strong, Whiskey Wars strong, Dahmer moderate, Ruby Bridges weak (big numbers were all kids' content), Zamperini weak.
- Dan approved adding the 3 that passed and moving McPherson to the backlog. With her in, 10 videos would hold 4 Pulpit & Scandal and no order passes the lane cap.
- New order (queue 23-31): MLK/FBI, Kuhlman, Dylan, Swaggart, Dahmer, Evangelicals ("They Stayed Out of Politics. Then Came 1979."), Mother Teresa, Whiskey Wars ("Why It's Still a Crime to Make Whiskey at Home"), Billy Sunday.
- Labels applied as the Researcher proposed: Evangelicals and Whiskey Wars The Faithful, Dahmer The Fallen.
- Dates assume MLK airs by Jan 18 (first slot) and Billy Sunday lands in late March (last slot); no cadence is recorded.

## 2026-12-11: Caps apply to short queues
- Dan approved: when the queue has fewer than 10 videos, the "max 3 per 10" lane and shape caps apply to the whole queue. Tested.

## 2026-12-11: Lessons from the Skool course, "Find Video Ideas" lesson
- Dan approved five calls where the course and our rules differed: brainstorming from one proven title pattern is fine but ideas still rotate shapes; "Why you're wrong about…" counts toward the 1-in-4 belief-correcting cap; thumbnail text still never repeats a title word; brainstorm with vidIQ and Claude, not Gemini; new rule: search the exact title on YouTube before queueing and drop or retitle if a big video already uses it.
- Not tested: these need judgment or a live YouTube search. Transcript kept off GitHub (course material is confidential).

## 2026-12-11: General YouTube playbook from Skool Step #2
- Dan wants course lessons written as rules for **any** channel he runs, not just this one. New `docs/youtube-playbook.md` holds them; `docs/rotation-rules.md` keeps channel-specific rules and points to it.
- Approved: name the emotion per idea; overplayed topics need a fresh angle (smaller story, opposite side, new argument, new information); mass-market subjects with untold stories; whole video keeps the packaging's promise; thumbnail contrast; faces when the script is about a person or a famous person comes up (replaces "lean away from single faces"); scripts aim for 90% entertainment, 10% teaching; positive video plus outreach kept as an optional tactic for other channels.
- Not tested yet: an "emotion" field on idea files could be checked later.

## 2026-12-11: Playbook additions from the rest of Skool Step #2
- Dan approved four more any-channel rules: find ideas outside YouTube and repackage, don't copy; idea-first videos are titled from a concrete angle inside the story and open on it; current events fast or as an evergreen history version; open with what viewers haven't heard. All 43 Step #2 videos are now transcribed (kept on Dan's drive, not GitHub).

## 2026-12-11: Decisions from Dan's coach calls (Issue #22)
- Source: all 25 full Fathom transcripts of Dan's coaching calls (Feb–Nov 2026). The advice report and notes for each call stay in the project files, not GitHub.
- Dan decided five clashes between the coach and our rules:
  1. A competitor's proven topic is fair game with our own research and angle. Never reuse their script.
  2. Bias: same scrutiny for every source, but follow the evidence to its verdict with no false balance. Dan's personality can show.
  3. A format that wins on real numbers can run as a series on every channel, The Unseen Hand included. Ideas in a series share a `series:` name, and the shape checks allow repeats within it, counting the series once toward the 3-in-10 cap (tested).
  4. Scripts are written with Claude.
  5. Benchmarks: 4% CTR passes, 5% is a hit; retention 40%+; 60%+ still watching at 30 seconds. These replace the old 5% check after video 23.
- Not decided: whether the rest of the coach's new advice becomes permanent playbook rules.

## 2026-12-11: Script and voiceover rules from Skool Step #3
- Dan approved for every channel (playbook): four proven hook types, show don't tell, simple words, a cliffhanger at the end of each section, credibility clips under about 10 seconds each, one call to action after the hook or midway, 8 to 16 minutes, voiceover delivery tips, how to brief AI for scripts, one script document per video.
- The Unseen Hand: the four hook types are allowed alongside our openers, and the call-to-action placement applies.

## 2026-12-11: Editing and publishing rules from Skool Steps #4 and #5
- Dan approved for every channel (playbook): clean audio first, copy a proven channel's editing style, few words on screen, music matched to each section (Dan has Epidemic Sound), point the viewer's eye, copyright care, no outro, honest altered-content answers, review packaging after a day and improve one thing each upload, community posts with images and links in a pinned comment.
- Dan: no AI video or AI photos in videos unless he asks. AI on thumbnails is case by case. This replaces "no AI images of real people or events" in the rotation rules.

## 2026-12-11: Thumbnails and money (Skool Step #6)
- Dan: no paid thumbnail designer. Thumbnails are made with Claude or another AI tool.
- Affiliates and sponsors aren't started yet. The course notes are kept as reference in `docs/monetization-notes.md` until Dan is ready.

## 2026-12-11: Thumbnail workflow (model-matched-thumbnails skill)
- Dan: add the `model-matched-thumbnails` skill as the thumbnail step for every channel. It replaces `thumbnail-brief-builder` when Claude makes the finished images.
- Dan's calls where the skill and our rules differed:
  1. Font: use each model's font. This replaces "one typeface as the channel signature".
  2. AI: real people always get a real photo. AI is fine for made-up people or scenes if they look real, never obviously AI-made.
  3. Models: our niche or close ones first; other niches are fine when the format carries over.
  4. Unused thumbnail versions in Drive can be deleted (exception added to guardrail 6).
  5. Success is judged by the playbook benchmarks (4% CTR passes, 5% is a hit), not the skill's 4.5% default.
- Pre-photo subjects: a museum scan of a painting, engraving or manuscript counts as the real photo.

## 2026-12-12: Coach feedback and final course rules
- Source: coaches' replies on Dan's 187 Skool posts, his Skool messages with the coaches, and the Skool bonus lesson on AI editing. Raw exports stay on Dan's drive.
- Dan approved for every channel (playbook): the coach rules on scripts, packaging and editing; final "anything else my viewer would like to know?" pass and AI-ism passes; [bracket] editor notes are ideas, not strict rules; natural context sound effects; high-end animated graphics for on-screen text; the four AI editor plugin rules; posting 1 to 2 times a week (3 fine); 8 to 12 minute videos for now.
- Dan: his editing style is established; only graphics and how information comes on screen change per channel.
- Dan: slang titles are fine when they perform; don't announce neutrality; the coaches' Gemini and AI-image advice is outdated (Claude for scripts, model-matched thumbnails).
- Not rules yet: sponsor fit stays in `docs/monetization-notes.md`; weekly idea scout approved in principle, sources still open.

## 2026-12-12: Unseen Hand style references; playbook stays channel-neutral
- Dan picked three editing style references for The Unseen Hand: NOT THE GOOD GIRL, Dark Docs, Epic History. They live in `docs/rotation-rules.md`, not the playbook.
- Dan will reuse this workflow on other channels, so the playbook stays channel-neutral. Two Unseen Hand mentions were moved out of it.

## 2026-12-12: Stuck video check
- From Edward (call 20 Nov, Skool message 29 Nov; re-upload method from the June calls). Dan picked option A: a day-7 check in the playbook for any channel. Under about 500 impressions or 50 views with no thumbnail-test winner means take it down, repackage (new title and thumbnail, hook and a few clips and one track changed) and re-upload.

## 2026-12-12: Limits on re-uploads
- Dan asked Claude to set the process. Added to the stuck video check: only stuck videos or ones with a clearly better packaging idea; keep anything with steady views; at most one re-upload a week, between new videos.

## 2026-12-12: The Unseen Hand editing style file
- Built from Dan's three references as a blend: Dark Docs decides look, grade, pacing and camera; Epic History decides maps, animated graphics, section cards and music; NOT THE GOOD GIRL decides how TV clips, news footage and headlines are used. Dan's rules override all three.
- Lives in `docs/channels/unseen-hand-style.md` (channel-specific); the editor's working copy is on Dan's DSP TRAVEL drive. Clips stay under about 10 s on screen per the playbook.

## 2026-12-12: Standard voiceover settings
- Dan: always use ElevenLabs Studio, Dan S. voice, Eleven v4, Stability 0 (Creative), Clone strength 30%, then Adobe Podcast Enhance on defaults. In the playbook for every channel.

## 2026-12-12: Sound effects are sourced, not made
- Dan: source real recorded sound effects (Epidemic Sound first) rather than creating them from scratch. Added to the playbook's sound effects rule for every channel.

## 2026-12-12: Unseen Hand style elements picked
- Dan judged element by element on the Premium blend test: text = Cinzel capitals + gold Montserrat sublines rising into focus over a thin gold line (the line must run exactly and fully under its own text; checked automatically); graphics = dark terrain maps and navy diagrams plus real photos with callouts and map insets; sound = quiet real ambience bed plus strong in-world sounds on key cuts. Two fonts (Cinzel + Montserrat) approved for this channel.

## 2026-12-12: On-screen timing and placement rules
- From Dan's notes on the Unseen Hand final style test, approved for every channel: text lands as the words are spoken; callouts only once the voiceover mentions the thing and only when needed; text and graphics never cover faces; graphics centered unless placed on purpose. The VP editor's QA checks these automatically where it can.

## 2026-12-12: Workflow order and the editor brief
- Dan: title, then thumbnail, then script, then a video editor brief; the AI editor makes the video from the brief. Added as the playbook's workflow order for every channel; the thumbnail step now starts after the title, before the script.

## 2026-12-13: Look decisions use comparison videos
- Dan: for look decisions on any channel, show short comparison videos with 4 labeled options per element, not whole test videos. In the playbook.

## 2026-12-14: Narrator personality for every script
- Dan approved his narrator spec for all channels: first person, "what I assumed, what I checked, what changed my mind", with his limits kept exactly (no personal life details, never invent facts about him, no punching down). Lives in `docs/narrator-personality.md`, linked from the playbook's script step.
- Changes Dan accepted: humor frequency is a per-channel tone dial (Unseen Hand: rare and dry, 2 to 3 light moments, never near victims; lighter channels keep 60 to 90 seconds); personal reactions stay short so the story leads; the pre-draft questions are optional, and if skipped Claude drafts the take and marks it [CONFIRM].

- 2026-12-13: Script final passes are now a fixed order (Dan): extra-info check for the audience, then two rounds of AI-isms. Edited the existing playbook rule rather than adding a new one.
- 2026-12-14: Adobe Enhance step standardized (Dan: "why is every thread trying to do this differently?"). Exact steps added under the voiceover rule in docs/youtube-playbook.md: Mac Remote Control session + handoff_serve.py pop-up helper.

## 2026-12-14: Checks at every workflow step
- Dan: every workflow step has checks Claude runs before Dan sees the work, in `docs/video-checklist.md` (tested). Dan named the after-launch checks: 72-hour CTR check against a 4.5% goal (replaces the old 4% pass line) plus the 30-second hold and the packaging rule, Drive cleanup, the day-7 stuck check, an analytics review every 2 weeks sorting videos into buckets with fixes, and a Monday monetization report on watch hours and subscribers.
- Idea scout (Dan, 14 Dec): a second scout runs Mondays and Thursdays on YouTube searches, Google Trends and news sites, never email (the inbox scout covers that). It follows Dan's shared scout spec, kept in the private project files because this repo is public. Confirmed strong ideas go straight into the queue; for this channel they also get an `ideas/` file. The Monday report and the 2-week analytics review run as scheduled tasks too.
- Dan (14 Dec): the title and thumbnail come from the same model video; the title is the model's title adapted to our subject. Edited the playbook's packaging rule. Dan approved the rest of the checklist ("correct, but more in-depth"), so each step now has detailed checks.

## 2026-12-14: Script revisions use color-coded rounds
- Dan: after v1, every round of feedback is edited into the same script doc, highlighted by round (yellow, green, blue, pink, orange) and logged in an Edit Key tab. Coach facts are checked against primary data, and the coach is never mentioned in the script. In the playbook's script section for every channel, with a check in `docs/video-checklist.md` (tested).

## 2026-12-14: Drive main folder mirrors the queue
- Dan: the main Unseen Hand Drive folder holds the production queue, in order. When he says "start the next project", take the lowest-numbered folder there.
- Folders numbered to match the queue (23 MLK/FBI ... 31 Billy Sunday). New folders made for Evangelicals (28) and Whiskey Wars (30).
- McPherson (backlog since 2026-12-11, script and VO done) and five Drive-only ideas not yet in this repo (Liturgy, Religious Test, Satanic Panic, Last Temptation, Ten Commandments) moved to the Ideas folder.
- Dan (permanent rule): queue order is decided by the analytics and data, with no approval step from him. Added to `AGENTS.md`.
- Dan (14 Dec): Claude is the default thumbnail maker over a one-shot from another AI tool. Models: find about 20, pick the top 12, build the top 6 as title and thumbnail pairs, then remix. Edited the playbook's thumbnail steps and the checklist (tested).
- 2026-12-15: Thumbnail process upgraded (million-view composed-scene models, 10+ concepts scored, show 3, AI base scenes allowed if they don't look AI). Synced by hand from the template; the private course-doc line was kept.
- 2026-12-15: Thumbnail AI base scenes are made in Codex instead of ChatGPT (Dan's choice after a side-by-side test on Statistically Speaking #33). Shared rule, changed in the template first.
- 2026-12-17: No personal photos of Dan or his family in any video or thumbnail, and never ask him for them (Dan's yes to a permanent rule for every channel; template PR 12).
- 2026-12-17: Dan (permanent rule): the idea scout checks conservative news sites by name (Fox News, Daily Wire, Washington Examiner, Washington Times, Christian Post, National Review) on every run, alongside mainstream and religion outlets, with the same scrutiny for all. Reddit is skipped because this setup can't reach it.
- 2026-12-18: Every voiceover is made through the ElevenLabs connector (MCP), not ElevenLabs Studio (about half the credits); fixes regenerate only the changed lines. Approved by Dan.
- 2026-12-18: Video files go to YouTube through Zapier, the same way on every channel (Dan: "Yes, if that is the best option"). Tested on one live channel: 911 MB uploaded as a private draft in about 90 seconds; 2.2 GB failed (Zapier out of space), so each upload uses a copy under 950 MB. Replaces the Mac upload script, which needed a weekly sign-in and whose Google app has no YouTube audit on record (YouTube can lock such videos as private). Each channel needs one Zapier sign-in and its own workflow.
- 2026-12-18: This channel's uploader is connected and tested with a private clip. Zapier workflow: "YouTube Upload - The Unseen Hand".
- 2026-12-18: Final files (script, thumbnails, dossier, editor notes, video file) live in each video's own Google Drive project folder, and the YouTube upload runs from there (Dan's permanent rule for every channel). Replaces the separate "~ YouTube Upload" folders made earlier the same day.
- 2026-12-18: One DSP TRAVEL layout for every channel: `VP Editor/<channel>/<video title>/`, no queue numbers, files go straight in (Dan's permanent rule). He chose new videos first; each older folder moves after its video is posted, so no edit breaks mid-way. Why: channels were mixed together, some videos had two folders, and numbers went stale when the queue moved.
- 2026-12-19: Thumbnails and video proofs are always posted in the chat for Dan to review; they go to Drive only after he approves (Dan's permanent rule for every channel). Replaces putting the review copy on Drive first.
- 2026-12-19: Once a video is public and its finals are confirmed on Drive, its DSP TRAVEL folder is deleted (Dan's process, approved for every channel). Replaces moving old folders into the new layout and keeping working files after posting.
- 2026-12-19: Upload copies have a quality floor: 10 Mbps video or higher, two-pass, never scaled down (Dan: don't sacrifice quality to fit Zapier). Tested on three 8-second samples of a finished 1080p video at about 12 Mbps: after a simulated YouTube compression, the copy scored within 1 dB (PSNR) of the full-size file. Anything that can't meet the floor goes up full size through Studio.
- 2026-12-23: Monday strategy meeting (Dan asked for a team of agents that meets every Monday to decide the channel's best direction: design, analytics, research, topics, trends, the queue). Six seats: Chair, Analyst, Researcher, Designer, Producer, Skeptic. It uses the scout, monetization and analytics reports rather than replacing them. Process in `docs/strategy-meeting.md`; minutes stay in the private project files because this repo is public. A trial the same day led to four fixes: Dan's recent choices go in the packet, published videos count when checking a new order, outside facts need links, and quiet weeks get a short version.
- 2026-12-23: Dan added a seventh seat to the Monday strategy meeting, the Competition Analyst, whose only job is studying other channels (topics, titles, thumbnails, scripts, design, graphics and animation) and showing how to adapt what works. Guide and watchlist: `docs/channels/unseen-hand-competitors.md`.
- 2026-12-23: Five edit rules for every channel, approved one by one by Dan after The Cult of Bill Gothard: videos run at least 8:00 and never with filler; interview clips never cut off the voiceover; no frozen frames, checked in the finished file; highlights cover the whole quote or headline; no end-screen section, with YouTube's next-video box over the last seconds of footage instead. A channel's own longer length rule still wins.
- 2026-12-23: Three more edit rules for The Unseen Hand only (Dan kept these off the other channels): text goes over footage and appears right away; moving footage comes before stills, with a shot about every 3.5 s; stand-in photos never suggest a different event or group. They live in `docs/channels/unseen-hand-style.md`.
- 2026-12-23: Blender renders and plain exports go through one shared job list on DSP TRAVEL, and Dan's two Macs decide who does each job (Dan: he doesn't want to choose or log on to the second Mac). Tested: a 120-frame render split across both Macs with every frame present, and a job from a missing Mac picked up by the other.
- 2026-12-23: Drive process fixed for every channel (Dan approved all five points): the Mac takes its rules from GitHub through the thread; sizes are checked with Google itself before anything is deleted; one list of seven main files goes to Google Drive, the same on every channel; transfer and review copies are cleared once the video is live; folders are renamed when a title changes, and moved to Completed, without asking. He added: coach videos are low-resolution copies uploaded straight into the coach post, scripts still go as Drive links, and unnecessary files come off DSP TRAVEL once a project is in Completed.
- 2026-12-23: vidIQ rule corrected (Dan: "use vidIQ at your disposal, just don't make content with it"): every channel can use it freely for anything except making content. Only Statistically Speaking is connected to it, so it can read private stats for that channel alone. This replaces "only when Dan asks".
- 2026-12-23: Close-tabs rule rebuilt (Dan: close tabs when Chrome is done with them and end the group). The Dec 16 version sat only in the playbook's upload section, so other jobs never saw it, and it allowed waiting until the thread ended. Now it is a guardrail in `AGENTS.md` for every job, plus a checklist step and a test: it covers the tab group, failed or paused jobs, Mac sessions, and naming any tab that won't close.
- 2026-12-23: All waiting edits can run at the same time (Dan: "all pending videos can go to edit"). Replaces two at once. Every render and clip conversion goes through the shared job list in small groups, because one edit that skipped it filled up the main Mac while the second sat idle.
- 2026-12-23: Stricter AI-ism check for every channel (Dan: the checks are "often missing a lot of things"; he picked "Yes, for every channel"). Nothing searched for the banned list before, it only covered exact phrases, and patterns were one vague line. Now a program must pass, a Claude that didn't write the script reads it fresh, and Dan sees what changed. Patterns are flagged, not banned: a script Dan loved has about 50 of them, mostly jokes, so banning them would flatten the humor.
- 2026-12-23: Backup for YouTube uploads on every channel (Dan picked "Yes, every channel"): when Zapier refuses a video or it is too big, Claude loads it from the Mac into Studio itself. Dan picks the file only if that fails too. This replaces Studio's picker as the fallback.
- 2026-12-24: Thumbnails that have been live on YouTube stay in the video's Google Drive folder, including test versions and ones later replaced (Dan: "Leave previously used thumbnails in Google Drive, rule for all channels"). Cleanup deletes only versions that never went live.
- 2026-12-25: Thumbnail options are shown three ways on every channel: a model sheet, a ClickLab mockup, and each thumbnail alone. The model sheet names each model's channel and video title, and every title we offer is adapted from a model's title (Dan: "the model sheet also needs to have the model title. Then we make titles based off the model titles adapted to our content"; "Ok I need all my channels to follow this"). Each title is searched on YouTube first, and reworded if a near-identical video on the same topic has about 50,000+ views. Each channel's look is unchanged.
- 2026-12-25: Thumbnails stay as close to the model as possible, adapted to our topic, on every channel (Dan: "It should be as close to the model as possible, but adapted to my projects across my channels"). Replaces the Dec 23 "borrow the idea, never a near-copy". Realistic look, no creator faces and each channel's own look still apply.
