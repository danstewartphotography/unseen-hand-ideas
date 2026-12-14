# Packaging & script rotation rules

Copied from the Google Doc "~ Packaging & Script Rotation Rules" (approved Nov 27, 2026). These keep every upload clearly different from the last, so the channel never looks templated (except a proven series, section 1). YouTube asks that each video's substance be "materially varied." It does not require a face or a host.

Rules marked **[tested]** are enforced by `src/rules.test.ts`.

## 1. Titles: six shapes, rotated
| Code | Shape | Example |
|---|---|---|
| A | Name: claim | Aimee Semple McPherson: Presumed Dead for 36 Days |
| B | Statement | The Church Put a Dead Pope on Trial |
| C | X. Then Y. | Henry VIII Defended the Church. Then He Broke With Rome. |
| D | Question | Was Joan of Arc a Heretic or a Saint? |
| E | How | How a King Ended Up Whipped at Thomas Becket's Tomb |
| F | Why | Why the FBI Mailed Martin Luther King Jr. a Tape |

- A new title never uses the same shape as either of the two videos before it. **[tested]**
- No shape takes more than 3 of any 10 titles. **[tested]**
- Under 60 characters. **[tested]** Every number must match its source.
- The first 45 seconds must pay off the title's promise, and the rest of the video must keep it.
- Ideas brainstormed from one proven title pattern still obey the shape rotation above, so spread them out, unless that pattern has already won on real numbers. Then it may run as a series: give those ideas the same `series:` name and the shape checks skip repeats within that series. **[tested]** General idea and packaging rules for every channel: `docs/youtube-playbook.md`.

## 2. Script structures: rotate four
1. **Climax first:** open on the turning point, then tell the story in order back up to it.
2. **The trial:** the case for, the case against, and the viewer decides.
3. **The ticking clock:** dated beats counting down to one moment.
4. **The object:** one document, recording or artifact the video keeps returning to.

Don't use the same structure on two videos in a row.

## 3. Openers, hook questions, closers
- **Openers (rotate):** an object or document · a quote in the subject's own words · a number · a scene set at a place · a present-day mirror. "The most [superlative] person in America…" is retired for now. The playbook's four hook types (minute by minute, climax first, hot take, how it happened) are also allowed.
- **Hook question shapes (rotate):** How did…? · Which was it, A or B? · Why would…? · What did they know? · Who…? Never the same shape as the last two scripts.
- **Belief-correcting setups** ("They had no idea…", "They have it backwards", "Why you're wrong about…") limited to 1 in 4 scripts.
- **Closers (rotate):** verdict to the viewer · return to the opening object · hand off to the next video · end on an open fact · the subject's own last words. No outro after the closer. A one-line moral closer is limited to 1 in 4. No "not X, he was Y" lines.
- **Calls to action (rotate):** a comment question about the verdict · "Who should we cover next?" · a pointer to a related video · an invitation to check the sources. No subscribe boilerplate. One per video, right after the hook or midway, with a reason to act.

### Narrator tone dial (this channel's setting for `docs/narrator-personality.md`)
- **Humor:** rare and dry. About 2 to 3 light moments per video, no more. Serious tone throughout, like the model channels.
- **No-joke zones:** never near heavy beats: victims, deaths, abuse, or anyone harmed. Leave a clear gap before and after them.
- **First-person share:** short. A line or two of reaction at a time; the hook and the reveals stay with the story.

## 4. Thumbnails
- **Made with the `model-matched-thumbnails` skill** (see `docs/youtube-playbook.md`). Use each model's font and look.
- **Text color:** never the same main color twice in a row. Add yellow, cream, black-on-light to the past white and red.
- **Main subject:** rotate person · place · object · document · archival photo. Use a face when the script is about a specific person or a famous person comes up in it. Real people get real photos, never AI. For subjects before photography (about 1850), a museum scan of a painting, engraving or manuscript counts as the real photo.
- **Shot:** alternate close-up and wide.
- **Model thumbnail:** never the same reference on two videos in a row.
- **Text:** 2–4 words, never repeating a title word (even if the model thumbnail does), adding a fact paid off in the first 45 seconds.

## 5. Topic lanes
| Lane | What fits |
|---|---|
| Pulpit & Scandal | Evangelists, televangelists, healers, reputations on trial |
| Faith & Power | Church against state, presidents, kings, civil rights |
| Famous Faith | Musicians, athletes, celebrities and the faith behind them |
| Saints & Relics | Saints, popes, martyrs, early and medieval church history |
| Faith Under Pressure | Doubt, persecution, faith and science |

Never the same lane twice in a row. **[tested]** No lane more than about 3 of any 10. **[tested]**

## 6. Visuals
- **Editing style references (3):** NOT THE GOOD GIRL, Dark Docs, Epic History. These guide graphics and how information comes on screen. The full editing style built from them: `docs/channels/unseen-hand-style.md`.
- Growth tactic note: the playbook's "positive video about a living famous person" rarely fits here, since most subjects have died.
- Mix footage types in every video: real clips, photos, documents, maps, motion graphics.
- No still holds longer than about 6 seconds without a camera move or cut.
- No AI video or AI photos in the video unless Dan asks for it. AI on thumbnails: see section 4 and the playbook.
- **Pre-photo topics (before about 1850):** no slideshow of paintings. Use real locations, manuscript scans, museum objects, animated maps. Label paintings with artist and date.

## 7. Dates and testing
- Dated videos keep their dates. A missed window moves to next year, never published late. **[flagged in STATUS.md]**
- After video 23, check the numbers against the benchmarks in `docs/youtube-playbook.md` (CTR goal 4.5%, 5% is a hit; retention 40%+; 60%+ still watching at 30 seconds). If it passes, follow the order; if not, revisit packaging.
- Log every upload: title shape, structure, hook, closer, lane, thumbnail subject, shot, text color, and 7-day CTR, retention and average view duration. Review after 10 uploads.
