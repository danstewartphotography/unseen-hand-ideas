# Post-mortem: Skool course Steps #3 to #6, Automation Templates, bonus lesson and coach feedback (2026-12-11 to 12)

## What happened
- Transcribed the teaching lessons for Steps #3 to #6, Automation Templates and the AI editing bonus lesson. Read Dan's 187 Skool posts with 1,268 replies and his Skool messages with the coaches. Turned Dan's answers into playbook rules (PRs 24, 25, 26 and this one).

## What went well
- Checked every lesson file on the drive (name and size) before telling Dan he could delete the Desktop copies.
- A running decisions list (`dan-decisions.md`) let Dan answer one item at a time when he had the time.

## What went wrong
- Background jobs stopped whenever the session went idle. Running in short foreground chunks and saving each piece fixed it.
- Skool's message paging took a few tries to work out (count-based, anchored on a message id).

## Proposed lessons (Dan to approve)
- Keep one running decisions file for each long piece of work, and close items off as Dan answers.
