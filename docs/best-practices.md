# Jason's best practices (from the Dec 2026 transcripts)

What this practice project is meant to teach.

## Before you start
1. **Practice on something that doesn't matter.** Learn the tools first ("learn Word before writing the novel").
2. **Firm guardrails at the beginning.** Garbage in, garbage out. State the design system (Untitled UI), "I'm not a developer, talk to me in plain English, brief and concise," where files live (Google Drive / Cloudways), and what to build on (not WordPress unless you choose it).
3. **Say it's a real software project.** "Use software best practices, but I'm not a developer, so handle it behind the scenes." That gets you tests, documentation and deploy gates.
4. **Expect the last 10% to take the longest.** AI gets you 80–90% fast; polish is like a renovation.

## How the work runs
5. **Use an orchestrator (project manager).** You talk only to it; it sends sub-agents. Keeps each agent's memory small and focused.
6. **GitHub is the source of truth** for code and text: plans, rules, ideas (as Issues or files), decisions. Less brittle than folders of Google Docs.
7. **Files and media live elsewhere** (Google Drive, Cloudways). GitHub is for code and text only.
8. **Markdown (.md), not Google Docs**, for anything agents read. Less clutter, less memory used.
9. **Deploy with Vercel (free)** when there's an app. Every change that passes the checks goes live at a private link.
10. **Rules become tests.** Once a rule is in code, the agent doesn't have to remember it; a broken rule blocks the change.
11. **One section at a time.** The first piece sets the pattern for the rest, and it's easier to review.
12. **Separate the brain from the screen.** The source-of-truth repo and any app that displays it are separate projects.

## Keeping it on track
13. **Ask before adding rules.** "Should this be a permanent rule?"
14. **Post-mortem at the end of each task.** "What did we learn about my preferences?" Save the answers as rules.
15. **Weekly bloat checks.** Clean up duplicate or contradictory instructions.
16. **Watch for "it forgot."** Long threads and big projects push old instructions out of memory. Fix with GitHub + rules files, not repetition.
17. **Step-by-step on risky changes.** Ask for a recommendation first instead of "just fix it."
18. **Set communication preferences once.** Have Claude interview you about how you like to be talked to, then save it.
19. **Proactive assistants (Duet) for personal life**, structured projects for business. Jason's personal choice.
