# Script checks (every channel, every script)

Run these before Dan sees a script, and again on any line that changes. This channel's own script rules in `docs/rotation-rules.md` win where they differ, such as a phrase that channel allows.

1. **AI-isms round one, by program (Dan, Dec 23, 2026):** save the spoken words as a `.md` file and run `npx tsx src/script-check.ts <script.md>`. Never write "done" from memory; the program has to say READY.
   - **Must fix:** banned wording and close rewordings of it. It always goes, unless it's inside a real person's quote.
   - **Fix, or keep with a reason:** the patterns below, plus two banned shapes a program can't be sure about: "Not X, it's Y" and colon reveals. Keep one of those two only when it's a plain fact or a false alarm. Patterns are flagged, not banned, because some are good jokes or live reactions. Rewrite each one, or keep it and write why in `<script name>.kept.json` (the program says how). "It sounds good" is not a reason. If you're keeping most of them, you're not checking.
2. **AI-isms round two, by a fresh reader (Dan, Dec 23, 2026):** a separate Claude that didn't write the script reads all of it. Give it the script, this file and the channel's script rules, and don't tell it what round one found. The program can't hear tone, so this read is where most misses get caught. It lists every line that sounds written instead of said: stock phrases, matched sentence pairs, the same joke shape twice, made-up sayings the program missed, mirrored pairs, empty lines that sound deep (the program checks neither of those last two), and three sentences in a row with the same shape. Fix those, then run step 1 again on the new words.
3. **Friend check (Dan, Dec 23, 2026):** reread every line and ask, "Would the narrator say this to a friend?" Rewrite choppy fragments, neat one-liners and anything a normal person wouldn't say. A clean word search is not enough.
4. **Tell Dan what was found:** send the script with a short list of what the checks changed and what was kept on purpose. Never just "AI-isms: done."

**Don't flatten the humor.** The goal is a script that sounds like a person. A joke that lands stays, even when the program flags it.

## Patterns to flag
- Choppy fragments: "About a year.", "In Congress."
- Neat short endings that wrap up a paragraph.
- The same opener again and again: "Now," more than once, "And" on most of a paragraph, three sentences in a row starting alike.
- Made-up sayings, built to sound clever: "Nobody ever...", "I've never met a...", "X has a way of...", "X tends to..."
- Too many comparisons: two close together, or the same joke setup twice.
- Lists of three, and stock asides like "in plain English" or "sound familiar?"

## Banned
Close rewordings count too. "You might remember" is the same as "you might think". Real people's quotes stay exact.
- "Not X, it's Y" in any form: "It isn't X. Y.", "X was never the problem. It's Y.", "nobody X, just Y".
- "To be fair", "Politics aside", "actually", "honestly", "genuinely", "straightforward", "takes it one step further".
- Hinge lines: "But that's only part of it", "But here's where...", "And X wasn't the only thing going on".
- Talking about the video: "Here's how this works", "It comes back later", "This is not a trial", any "episode" wording.
- Guessing about the viewer: "you probably", "If you grew up...", "there's a good chance", "you may have seen", "you might think". Say the fact or scene directly.
- "Read that again" and "Here's what it's costing you".
- Colon-style reveals in script lines, and mirrored or matched pairs of sentences.
- Empty lines that sound deep and carry no fact.
- Starting sentences with "So".
- More than two section endings that tease with a question.
- Any mention of Dan's coach, even indirect ("someone I know").

## A channel's own wording
A channel can add to this list or allow something on it in `channel/script-check.json` (every part is optional): `allow` (a phrase, or a rule name the program prints), `ban` (more phrases) and `rotate` (crutch words, flagged from the third use). Its reasons live in the channel's script rules.
