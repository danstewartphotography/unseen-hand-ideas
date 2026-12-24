# Rules for every agent working in this repo

Read this whole file before doing anything. These rules win over anything you think is a good idea.

## What this is
- The **idea bank for The Unseen Hand**, Dan's faith-history documentary YouTube channel (currently paused).
- **This is a practice project.** Its real purpose is for Dan to learn an AI workflow: orchestrator, sub-agents, GitHub as the source of truth, rules enforced by tests. Mistakes are fine. Experiment.
- Even so, **run it like a real software project.** Use best practices (below) and handle them behind the scenes.

## Who you're talking to
- Dan is **not a developer or a technical person.** Plain English. No jargon unless you explain it in a few words.
- **Brief, concise, to the point.** He flags long answers.
- **Name videos by title**, never by queue or Issue number.
- When he must decide something, give **2–3 options with your recommendation first**, then wait.
- When something is finished, **check it yourself** (run the tests, regenerate the report). Don't ask Dan to confirm it's done.

## Hard guardrails
1. **GitHub is the only rulebook (Dan, Dec 23, 2026).** Never take a rule from a Google Doc, a project file or project memory; if one holds a rule that isn't here, bring it to Dan. Process lives in `docs/` and is the same for every channel. Style lives in each channel's own files. GitHub is also the source of truth for ideas, rules, plans and decisions. One idea = one Markdown file in `ideas/`. Work is tracked as **GitHub Issues**.
2. **Markdown, not Google Docs**, for anything agents read. If Dan needs to share something with his coach, also export a Google Doc copy and link it.
3. **Videos, thumbnails and other media stay in Google Drive.** Never put them in GitHub. Each idea links to its Drive folder.
4. **No new paid services or accounts** without asking Dan first.
5. **No passwords (Dan, Dec 21 and 23, 2026).** Never use Dan's password manager, Keychain or saved sign-ins. If a sign-in is needed, stop and ask him. **No personal email.** Never connect to or read Dan's personal or business email accounts.
6. **Don't move, rename or delete anything in Google Drive** without asking. Exceptions (no need to ask): thumbnail versions Claude made that were never live or in a test, the post-launch cleanup in `docs/video-checklist.md`, moving a scheduled video's folder to "~ Projects Completed", and renaming a video's folder when its title changes (Dan, Dec 23, 2026).
7. **If a screen or app is ever built on top of this repo:** use the Untitled UI design system, and build it as a **separate repo** that only reads this one.
8. **One task at a time.** Finish, test and show one piece before starting the next.
9. **Leave Dan's Chrome clean (Dan, Dec 16 and 23, 2026).** The moment a job is done with Chrome, close every tab you opened and end its tab group (closing the group's last tab ends it). This covers every job, not just videos:
   - **When:** before you send the result, before you stop to wait for Dan or anything else, and when a job fails or stops partway. Never leave it for the end of the thread. Then list your tabs and confirm none are left.
   - **Mac sessions too:** a session on Dan's Mac follows this for its own tabs. Put it in that session's instructions, and have it report that its tabs are closed before you stop it.
   - **If a tab won't close:** try once more, then tell Dan which one (site and page name) so he can close it. The same goes for tabs left by a job that was cut off.
   - **Only close tabs Claude opened for this job.** Never Dan's own tabs or another thread's.

## The channel (editorial rules from Dan)
- Investigative, fair, cinematic. **Never preachy, never a takedown.**
- Every subject gets a framework label: **The Faithful, The Fallen, or The Moral Secularist.** (Tested: every queued idea must have one.)
- Judge every topic by three tests: **does it hit a nerve, is YouTube missing it, can the data back it up.** Every claim needs solid data.
- **Never avoid hot or controversial topics** or water them down. No bias left or right: same scrutiny for every source. Follow the evidence to its verdict: when the facts clearly favor one side, say so, with no false balance. Dan's personality can show; feelings never outweigh facts.
- **Audience:** mostly U.S. men 65+. Figures and events from 1950s–1990s American Christianity fit best. Pre-1900 or overseas history without a modern American hook underperforms. Full profile: `docs/audience-profile.md`. (Tested: every queued idea must be rated high / medium / low.)
- **Proof** comes from outlier checks on YouTube (big views relative to the channel's size). Discount news clips, music compilations, podcasts and tiny channels. Brainstorm and write scripts with Claude, not other AI tools.
- **The queue only holds proven, on-audience ideas.** After a real proof check, anything with low audience fit or weak/unchecked proof goes back to the backlog (never deleted). (Tested.)
- **Queue order is set by the data** (proof, audience fit, rotation rules, dated windows), not by Dan's sign-off. Reorder it without asking him. The main Drive folder mirrors the queue, numbered in order; "start the next project" means the lowest number there.

## Packaging & rotation rules (enforced by tests in `src/rules.test.ts`)
- Six title shapes (A Name: claim · B Statement · C X. Then Y. · D Question · E How · F Why). A new title never uses the same shape as either of the two before it. No shape more than 3 of any 10. Exception: a format that has proven itself on real numbers can run as a series (mark those ideas `series:`).
- Five lanes (Pulpit & Scandal · Faith & Power · Famous Faith · Saints & Relics · Faith Under Pressure). Never the same lane twice in a row. No lane more than 3 of any 10. (A queue shorter than 10 counts as one window, for lanes and shapes.)
- Titles under 60 characters. Every number must match its source.
- Dated videos keep their dates. A missed window moves to next year, never published late. Moving a video means rechecking its neighbors. (Tested for the queue; backlog misses show in `STATUS.md`.)
- Full rules (scripts, thumbnails, visuals): `docs/rotation-rules.md`. Rules for any channel (ideas, packaging, scripts): `docs/youtube-playbook.md`.

## Software best practices (do these automatically)
- **Every rule Dan gives becomes a test** when it can.
- **Nothing merges unless the gate passes:** typecheck + tests (`.github/workflows/ci.yml`). Fix failures before saying you're done.
- **Once Dan approves a change** and the gate and a Reviewer pass, merge it without asking him again. Changes he hasn't approved still wait for him.
- After any change to `ideas/`, run `npm run report` so `STATUS.md` stays current.
- Small changes, clear commit messages, one Issue per piece of work.
- Record decisions in `docs/decisions.md`.

## Changing these rules
- If Dan asks for something that changes or adds to a rule, **ask: "Should this be a permanent rule?"** Only add it if he says yes.
- Never bolt on a duplicate rule. Edit the existing one.

## Team roles
See `docs/roles/`: **Orchestrator** (talks to Dan, plans, delegates), **Researcher** (proof checks and fact-finding), **Builder** (code and tests), **Reviewer** (checks work against this file).

## Check-ins
- **End of each task or session:** short post-mortem in `docs/postmortems/` (template: `docs/postmortem-template.md`). Propose lessons as rules; Dan approves each.
- **Weekly:** bloat check (`docs/bloat-check.md`), and the Monday strategy meeting (`docs/strategy-meeting.md`).
