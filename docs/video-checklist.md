# Video checklist (every video, every channel)

Claude runs each step's checks **itself** and writes pass or fail before showing Dan anything from that step. A failed check is fixed first, never handed to Dan. Copy this list into the video's Drive folder as `CHECKS.md` at the start and tick it off as you go; the post-mortem links to it.

Each check points to the rule it enforces. The rule lives in `docs/youtube-playbook.md` or the channel's own files; this list only says **when** to check it. Channel-specific numbers (title shapes, lanes, style file) come from the channel's files.

## 1. Idea
- [ ] Proof: an outlier check on real numbers (channel rules), and recent videos on the subject did well.
- [ ] Exact-title search on YouTube: no big video already uses it.
- [ ] The emotion is named, and the fresh angle if the subject has been covered.
- [ ] Repo tests pass (`npm test`) after the idea file is added or moved.

## 2. Title
- [ ] Under 60 characters; title-shape and lane rotation pass (repo tests).
- [ ] Every number matches its source.
- [ ] The payoff isn't given away.

## 3. Thumbnail
- [ ] Side by side with its model: layout, font, colors match; only the subject changed.
- [ ] Real people are real photos; nothing looks obviously AI-made.
- [ ] Text adds something new (no word from the title) and reads at phone size (check at 320 px wide).
- [ ] At least 1280×720, 16:9. CC photo credits written down for the description.

## 4. Script
- [ ] Fact check: every number, date, name and quote is listed with its source link, and each one matches.
- [ ] The hook speaks to the title and thumbnail in its first lines, and the whole script keeps their promise.
- [ ] Final passes done and noted in the header (extra-info check, two AI-isms rounds).
- [ ] Length fits the target at the planned voiceover speed; ad-friendliness checklist answered honestly.

## 5. Voiceover
- [ ] Settings confirmed on screen before generating (playbook voiceover rule).
- [ ] Full listen-through or transcript compare against the script: no skipped lines, wrong names or glitches.
- [ ] Enhance step on its default settings; final WAV and MP3 in the video's Drive folder.

## 6. Editor brief
- [ ] Covers every script section, with Dan's latest notes built in.
- [ ] Follows the brief format in the playbook, and points to the channel's style file.

## 7. Edit (before every preview Dan sees)
- [ ] Repeat check: no clip or still used twice.
- [ ] On-screen text: spelled right, matches the script, and only says what the voiceover says.
- [ ] Sound: loudness about -14 LUFS, no clipping, music under every section, no lyrics, sound effects are real recordings.
- [ ] Real footage only (no AI images unless Dan asked); each borrowed clip about 10 seconds or less.
- [ ] Every one of Dan's notes swept across the whole video, not just the spot he named.
- [ ] Credits list complete, with each license.

## 8. Upload
- [ ] Title and thumbnails are the locked versions; Test & Compare set with the finals.
- [ ] Description: sources, photo credits, and any warning or link the video promises.
- [ ] Altered-content and ad questions answered honestly; end screen and publish time checked.
- [ ] Watch the uploaded video once on YouTube (start, middle, end) for a bad render or missing audio.

## 9. After launch
- [ ] 72 hours: CTR and retention against the playbook benchmarks.
- [ ] Day 7: stuck video check.
- [ ] Drive cleanup: list what will be trashed, then trash it.
- [ ] Post-mortem, with any new candidate rules for Dan.
