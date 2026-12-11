# Weekly bloat check

Instruction files grow every time a rule is bolted on. Once a week, one agent:

1. Reads `AGENTS.md`, `CLAUDE.md` and everything in `docs/roles/`.
2. Finds rules that repeat, contradict each other, or are out of date.
3. Merges duplicates into one clear line. Moves anything only one role needs into that role's file.
4. Confirms every rule that can be tested has a test.
5. Shows Dan a short before/after list and changes nothing until he says yes.
