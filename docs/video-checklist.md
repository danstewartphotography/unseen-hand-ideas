# Video checklist (every video, every channel)

Claude runs each step's checks **itself** and writes pass or fail before showing Dan anything from that step. A failed check is fixed first, never handed to Dan. Copy this list into the video's DSP TRAVEL folder as `CHECKS.md` at the start and tick it off as you go; the post-mortem links to it.

Each check points to the rule it enforces. The rule lives in `docs/youtube-playbook.md` or the channel's own files; this list only says **when** to check it. Channel-specific numbers (title shapes, lanes, style file) come from the channel's files.

## Every step that used Chrome
- [ ] Every tab Claude opened is closed and the tab group is gone, on Dan's Mac sessions too (tabs listed to confirm). Any tab that wouldn't close was named to Dan.

## 1. Idea
- [ ] Proof on real numbers: an outlier check (big views for the channel's size), ignoring news clips, music compilations, podcasts and tiny channels. Note the outliers found.
- [ ] Track record: recent videos on the subject did well, not just one old hit.
- [ ] Gap: YouTube hasn't covered it, or there's a fresh angle (a smaller story inside the big one, the other side, new information since the big videos).
- [ ] The three tests answered in one line each: does it hit a nerve, is YouTube missing it, can the data back it up. The emotion it gives the viewer is named.
- [ ] Audience fit rated against the channel's audience profile; channel label set (for this channel, the framework label).
- [ ] Dates: any anniversary or news window is written down, and the slot keeps it.
- [ ] Repo tests pass (`npm test`) and `npm run report` is run after the idea file is added or moved.

## 2. Title (from the model video)
- [ ] Models: the course model doc checked first. Only if none fit: million-view composed-scene models found, 10+ concepts written and scored (lowest of four lines decides, pass bar 8), and the best 3 shown. The chosen model is one proven outlier video. Its title and its thumbnail are used together: the title is the model's title with our subject swapped in, keeping its structure and its hook word. The same goes for every spare title option.
- [ ] Reads naturally for our subject and keeps the model's logic; nothing forced in to fit.
- [ ] Under 60 characters; title-shape and lane rotation pass (repo tests), unless it runs as a proven series.
- [ ] Every number in it matches its source exactly.
- [ ] Each title searched on YouTube: any with a near-identical video on the same topic at about 50,000+ views was reworded.
- [ ] Payoff not given away; a little-known person is led with the tension, not the name.

## 3. Thumbnail (from the same model video)
- [ ] Built from the same model as the title, and placed side by side with it: composition, font (the model's exact font), color grade and text style all match the model's quality, with only the subject changed. Checked at phone size in a feed mockup, and no AI tells (hands, eyes, warped text).
- [ ] The whole thumbnail, text included, was made in Codex (ChatGPT only if Codex couldn't run, and Dan was told). It is as close to the model as possible, adapted to our topic, with none of the model's own photos, artwork or logos, and it was made fresh, not re-edited over and over.
- [ ] Any famous face has an obvious link to the topic.
- [ ] Real people are real photos, never AI faces. Anything AI-made (objects, scenes) looks real; nothing obviously AI.
- [ ] Contrast: the subject stands out from the background; text has a heavy shadow.
- [ ] Text adds something new (no word from the title), is short, and reads at phone size (check at 320 px wide).
- [ ] The most recognizable face of the subject; no symbols YouTube may hide.
- [ ] At least 1280×720, 16:9, upscaled; each option keeps its letter from first sheet to finals. Finals beyond the top pick still suit the locked title.
- [ ] CC photo credits written down for the description; thumbnails posted in the chat for Dan to review, and saved to the video's Drive "Thumbnails" folder only after he approves.
- [ ] Options shown three ways: a model sheet (ours next to its model, with the model's channel name and title, and our title adapted from it), a ClickLab mockup, and each thumbnail on its own.

## 4. Script
- [ ] Fact check: every number, date, name, place and quote is listed with its source link, and each one is checked against that source. Anything unconfirmed is fixed or cut, never left in.
- [ ] Same scrutiny for every source; the verdict follows the evidence with no false balance; nothing softened for being controversial.
- [ ] The hook speaks to the title and thumbnail in its first lines and opens on what viewers haven't heard; the whole script keeps the title's promise.
- [ ] Every section ends on a cliffhanger; one call to action, not at the end; no outro.
- [ ] Narrator personality and the channel's tone dial followed.
- [ ] Final passes done and noted in the header: extra-info check, AI-isms round one (`src/script-check.ts` says READY), AI-isms round two (read by a Claude that didn't write it), friend check (`docs/script-checks.md`). Dan gets a short list of what changed and what was kept.
- [ ] Editor notes in [brackets] with links; key words and numbers to show on screen marked.
- [ ] Length fits the target at the planned voiceover speed (word count checked); YouTube's ad-friendliness checklist answered honestly.
- [ ] Every revision Dan sees has its new words in color; the color comes off once he approves.
- [ ] After each feedback round: edited in the same doc, only the changed words highlighted in the round's color (no color bleed), Edit Key entry added with every cut quoted, coach facts checked against primary data, no mention of the coach, `src/script-check.ts` run again.

## 5. Voiceover
- [ ] Settings confirmed on screen before generating (voice, model, stability, clone strength per the playbook).
- [ ] Transcript of the voiceover compared line by line with the script: no skipped or repeated lines, names and numbers said right, no glitches or odd breaths.
- [ ] Length matches the estimate; any line that fails is regenerated, not left in.
- [ ] Sped up to 1.15x (pitch unchanged) unless Dan picked another speed for this video.
- [ ] Enhance run the standard way on default settings, WAV in and WAV out; final WAV and MP3 in the video's Drive folder.

## 6. Editor brief
- [ ] Made from the locked script and the final voiceover, in the playbook's brief format, pointing to the channel's style file.
- [ ] Covers every script section with timestamps and first and last lines.
- [ ] Dan's latest notes built in, and every standing edit rule from earlier videos listed.
- [ ] Footage sources named for each section, with real footage first and licenses noted.

## 7. Edit (before every preview Dan sees)
- [ ] Runtime is at least 8:00 (or the channel's own longer minimum), with no filler added to get there.
- [ ] Repeat check: no clip or still used twice anywhere.
- [ ] Interview clips: a transcript of the finished video shows every narration sentence finishing before a clip starts, and every clip starting and ending on whole words.
- [ ] No frozen frames: the first and last 1.5 seconds of every clip compared frame by frame in the finished file and in the copy Dan will watch.
- [ ] Every highlight covers the whole quote or headline the voiceover says.
- [ ] Ends on the closing beat, with no end-screen section.
- [ ] On-screen text: spelled right, matches the script, only says what the voiceover says, lands as the words are spoken, never covers a face or text already in the image.
- [ ] Sound: loudness about -14 LUFS, no clipping, voice always clear over music, music under every section with smooth changes, no lyrics, sound effects are real recordings that fit the picture.
- [ ] Picture: real footage only (no AI images unless Dan asked); every shot moves per the style file; each borrowed clip about 10 seconds or less; no black frames or gaps.
- [ ] Sensitive images handled for ad safety (blurred or cut where needed), and explained on screen if the video promises more in the description.
- [ ] Every one of Dan's notes swept across the whole video, with the list of spots shown before the rebuild.
- [ ] Watched start to finish at full size and on a phone-size preview before it goes to Dan.
- [ ] Credits list complete, with each license.
- [ ] The review copy has at least 160 kb/s stereo sound.
- [ ] The video proof is posted in the chat for Dan to review. Nothing goes to Drive until he approves it.
- [ ] Once he approves the proof, on a channel with coach review: a low-resolution copy with good sound is uploaded straight into the coach post (a Drive link only if that upload fails).

## 8. Upload
- [ ] Upload copy meets the playbook's quality floor (10 Mbps or higher, same size and frame rate as the final) and looks the same as the final side by side.
- [ ] File uploaded through the channel's Zapier workflow, or its backup if Zapier refuses (playbook "Mac access and uploading"); all seven main files (final video, final thumbnails, script, dossier, editor notes, final voiceover and credits) are in the video's Drive project folder, and no test files or old versions are (thumbnails that have been live stay).
- [ ] Title and thumbnails are the locked versions; Test & Compare set with the finals.
- [ ] Description: a short hook, sources, photo and footage credits, and any warning or link the video promises (each link opened to check it works).
- [ ] Chapters, tags and cards set; the clickable next-video box is over the last seconds of footage, clear of faces and text; altered-content and ad questions answered honestly.
- [ ] Publish date and time read back from YouTube after scheduling, in Eastern time, and they match what Dan approved; any dated window respected. Then the video's Drive folder moves to "~ Projects Completed", and its tests, drafts and old versions come off DSP TRAVEL (playbook "Where files go on DSP TRAVEL").
- [ ] Watch the uploaded video once on YouTube (start, middle, end) for a bad render or missing audio, and check Studio for copyright claims.

## 9. After launch
- [ ] 72 hours: compare CTR to the 4.5% goal and check the 30-second hold (60%+), then apply the packaging rule (playbook benchmarks): low CTR means fix the packaging (if the thumbnail is good, change the title, not the thumbnail); a low hold means the video itself is the problem, so note the hook fix for the next video.
- [ ] Day 7: stuck video check.
- [ ] Cleanup: trash the leftover files in the video's Drive folder (old versions, samples, option reels, thumbnails that never went live, temp sources, review copies, the smaller upload copy). Keep only the seven main files (final video, final thumbnails, script, dossier, editor notes, final voiceover and credits). Test and working files are never uploaded. Every thumbnail that has been live on YouTube stays, even if it was replaced or lost a test.
- [ ] DSP TRAVEL: once the video is public and the finals are confirmed on Drive (final video the same size in bytes, checked with Google itself), its folder on the drive is deleted, after the playbook's checks.
- [ ] Post-mortem, with any new candidate rules for Dan.

## Recurring (whole channel)
- [ ] Every 2 weeks: analytics review. Sort each video into a bucket (hit, passing, packaging problem, video problem, stuck) and name the fix for each one that isn't a hit or passing.
- [ ] Mondays and Thursdays: idea scout. Find proven outlier topics from YouTube searches, Google Trends and news sites (never Dan's email; a separate scout covers it), score and file each idea by the shared scout spec (kept privately in the project files, not in this public repo), and add strong ideas to the channel's Drive ideas folder or queue. For this channel, a confirmed strong idea also gets an `ideas/` file, and the repo tests must pass.
- [ ] Every Monday: monetization report on watch hours and subscribers, against YouTube's current Partner Program thresholds (look them up each time; they change).
- [ ] Every Monday, after the scout and the monetization report: strategy meeting. A team of agents reviews numbers, trends, design and the queue, and picks the channel's direction for the week (`docs/strategy-meeting.md`).
