# The Unseen Hand: idea bank

Every video idea for The Unseen Hand, one Markdown file each, with Dan's packaging and rotation rules enforced by tests.

It's also a **practice project** for the workflow Jason recommended: orchestrator + sub-agents, GitHub as the source of truth, rules enforced in code.

## For agents: read in this order
1. `AGENTS.md`: all the rules (required)
2. Your role in `docs/roles/`
3. The Issue you're working on

## For Dan
- **Start here:** `KICKOFF.md` is the prompt to paste into your project manager.
- **Where things stand:** `STATUS.md`
- **Why it's set up this way:** `docs/best-practices.md`
- **What's been decided:** `docs/decisions.md`

## What's here
| Folder / file | What it holds |
|---|---|
| `ideas/` | One file per idea: status, lane, title shape, proof, date window, Drive link |
| `src/rules.ts` | Your rotation rules as code |
| `src/rules.test.ts` | Tests that block any change that breaks a rule |
| `STATUS.md` | Generated report: queue, backlog, what needs attention |
| `docs/` | Audience profile, rotation rules, roles, decisions, post-mortems |
| `.github/workflows/ci.yml` | The quality gate |

Videos and thumbnails stay in Google Drive. Each idea links to its folder.

## Commands (agents run these)
`npm test` · `npm run typecheck` · `npm run report`
