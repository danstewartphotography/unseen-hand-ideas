// Dan's rule: every workflow step has checks Claude runs before Dan sees the work.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const checklist = readFileSync("docs/video-checklist.md", "utf8");
const playbook = readFileSync("docs/youtube-playbook.md", "utf8");

const steps = ["Every step that used Chrome", "Idea", "Title", "Thumbnail", "Script", "Voiceover", "Editor brief", "Edit", "Upload", "After launch", "Recurring"];

// Splits the checklist into its "## N. Step" sections.
const sections = new Map(
    checklist
        .split(/^## /m)
        .slice(1)
        .map((block) => {
            const [heading, ...rest] = block.split("\n");
            return [heading.replace(/^\d+\.\s*/, "").replace(/\s*\(.*\)$/, "").trim(), rest.join("\n")] as const;
        }),
);

describe("every workflow step has checks", () => {
    it("the checklist has every step, in order", () => expect([...sections.keys()]).toEqual(steps));
    it.each(steps)("%s has at least one check", (step) => {
        expect((sections.get(step) ?? "").match(/^- \[ \] /gm)?.length ?? 0).toBeGreaterThan(0);
    });
    it("the playbook points to the checklist", () => expect(playbook).toContain("docs/video-checklist.md"));
});

describe("title and thumbnail come from one model video", () => {
    it("the title is the model's title with our subject", () => {
        expect(sections.get("Title")).toMatch(/model's title with our subject swapped in/);
    });
    it("the thumbnail is built from the same model", () => {
        expect(sections.get("Thumbnail")).toMatch(/same model as the title/);
    });
    it("models are million-view scenes; 10+ concepts scored, best 3 shown", () => {
        expect(playbook).toMatch(/1M\+ views.*composed scene/);
        expect(playbook).toMatch(/10\+ concepts.*pass bar is 8.*best 3/);
        expect(sections.get("Title")).toMatch(/10\+ concepts .*pass bar 8.*best 3/);
    });
    it("the course models come first", () => {
        expect(playbook).toContain("Start from the course models.");
        expect(sections.get("Title")).toMatch(/course model doc checked first. Only if none fit/);
    });
    it("Codex makes the whole thumbnail", () => expect(playbook).toMatch(/Codex makes the whole thumbnail, text included/));
    it("the playbook says so too", () => expect(playbook).toContain("title and thumbnail from the same model video"));
    it("ChatGPT is only the backup, and Claude never builds one in code", () => {
        expect(playbook).toMatch(/ChatGPT is only the backup/);
        expect(playbook).toMatch(/never builds a thumbnail or adds text in code/);
        expect(sections.get("Thumbnail")).toMatch(/made in Codex \(ChatGPT only if Codex couldn't run/);
    });
});

describe("script feedback rounds are color-coded in one doc", () => {
    it("the playbook has the round colors in order", () => {
        expect(playbook).toMatch(/round 1 yellow, 2 green, 3 blue, 4 pink, 5 orange/);
    });
    it("the script checks cover each feedback round", () => {
        expect(sections.get("Script")).toMatch(/After each feedback round: edited in the same doc/);
    });
});

describe("Dan reviews thumbnails and video proofs in the chat before Drive", () => {
    it("video proofs: chat first, then a low-resolution copy straight to the coaches", () => {
        expect(sections.get("Edit")).toMatch(/video proof is posted in the chat for Dan to review\. Nothing goes to Drive until he approves/);
        expect(sections.get("Edit")).toMatch(/Once he approves the proof.*low-resolution copy with good sound is uploaded straight into the coach post/);
        expect(playbook).toContain("Video proofs go in the chat first");
    });
    it("thumbnails: chat first, then Drive", () => {
        expect(sections.get("Thumbnail")).toMatch(/thumbnails posted in the chat for Dan to review, and saved to .* only after he approves/);
        expect(playbook).toMatch(/post the thumbnail images in the chat for Dan to review\. Nothing goes to Drive until he approves/);
    });
});

describe("no approval stops between the voiceover and the edit", () => {
    it("the playbook says the steps after the voiceover run without asking", () => {
        expect(playbook).toMatch(/once Dan approves the voiceover, every step up to and including starting the edit .* runs without asking him/);
    });
});

describe("voiceover speed defaults to 1.15x", () => {
    it("the playbook sets 1.15x as the default", () => expect(playbook).toContain("1.15x by default"));
    it("the voiceover checks confirm the speed", () => expect(sections.get("Voiceover")).toMatch(/Sped up to 1\.15x/));
});

describe("Dan's edit rules from Dec 23 are written down and checked before every preview", () => {
    const edit = sections.get("Edit") ?? "";
    it("videos run at least 8:00, never with filler", () => {
        expect(playbook).toMatch(/never under 8:00.*never filler/);
        expect(edit).toMatch(/Runtime is at least 8:00/);
    });
    it("interview clips never cut off the voiceover", () => {
        expect(playbook).toMatch(/Interview clips never cut off the voiceover.*starts and ends on whole words/);
        expect(edit).toMatch(/every narration sentence finishing before a clip starts/);
    });
    it("no frozen frames, checked in the finished file", () => {
        expect(playbook).toMatch(/No frozen frames.*Check the finished video file/);
        expect(edit).toMatch(/No frozen frames: .*frame by frame in the finished file/);
    });
    it("highlights cover the whole quote or headline", () => {
        expect(playbook).toMatch(/Highlights cover everything the voiceover quotes/);
        expect(edit).toMatch(/Every highlight covers the whole quote or headline/);
    });
    it("no end-screen section; the next-video box goes over the last footage", () => {
        expect(playbook).toMatch(/No outro and no end-screen section.*next-video box sits over the last seconds of real footage/);
        expect(edit).toMatch(/no end-screen section/);
        expect(sections.get("Upload")).toMatch(/next-video box is over the last seconds of footage/);
    });
});

describe("Dan's after-launch and recurring checks are on the list", () => {
    const after = sections.get("After launch") ?? "";
    const recurring = sections.get("Recurring") ?? "";
    it("72-hour CTR check against the 4.5% goal, with the 30-second hold", () => {
        expect(after).toMatch(/72 hours.*4\.5%.*30-second hold/);
    });
    it("day-7 stuck video check", () => expect(after).toMatch(/Day 7: stuck video check/));
    it("thumbnails that have been live stay on Drive", () => {
        expect(playbook).toMatch(/Every thumbnail that has been live stays in that folder .*every channel\),\*\* including Test & Compare versions and ones later replaced\. Never trash them/);
        expect(playbook).toMatch(/trash the old one Claude put there, except a thumbnail that has been live/);
        expect(playbook).not.toContain("delete the unused versions");
        expect(after).toMatch(/Every thumbnail that has been live on YouTube stays/);
        expect(after).not.toContain("extra thumbnails");
    });
    it("Drive folder cleanup", () => expect(after).toMatch(/Cleanup: trash the leftover files/));
    it("Drive keeps only the seven main files", () => {
        expect(after).toMatch(/Keep only the seven main files \(final video, final thumbnails, script, dossier, editor notes, final voiceover and credits\)\. Test and working files are never uploaded/);
    });
    it("analytics review every 2 weeks with buckets and fixes", () => {
        expect(recurring).toMatch(/Every 2 weeks: analytics review.*bucket.*fix/);
    });
    it("twice-weekly idea scout into the Drive ideas folder", () => {
        expect(recurring).toMatch(/Mondays and Thursdays: idea scout.*never Dan's email.*Drive ideas folder/);
    });
    it("Monday report on watch hours and subscribers", () => {
        expect(recurring).toMatch(/Every Monday: .*watch hours and subscribers/);
    });
    it("the playbook's CTR goal is 4.5%", () => expect(playbook).toContain("4.5% is the goal"));
});

describe("the video file goes up through Zapier", () => {
    it("the playbook names the route, the size limit and the private draft", () => {
        expect(playbook).toMatch(/upload copy under 950 MB/);
        expect(playbook).toContain("YouTube Upload - <channel name>");
        expect(playbook).toMatch(/always as a \*\*private draft\*\*/);
    });
    it("only the main files go to the video's own Drive project folder, the same list on every channel", () => {
        expect(playbook).toMatch(/that video's own project folder/);
        expect(playbook).toMatch(/Only the main files go to Google Drive .*every channel\):\*\* final video, final thumbnails, script, dossier, editor notes, final voiceover and credits\. Nothing else: no test files/);
        expect(playbook).not.toContain("~ YouTube Upload");
        expect(sections.get("Upload")).toMatch(/all seven main files \(final video, final thumbnails, script, dossier, editor notes, final voiceover and credits\) are in the video's Drive project folder, and no test files/);
    });
    it("the upload copy never drops below the quality floor", () => {
        expect(playbook).toMatch(/video at \*\*10 Mbps or higher\*\*/);
        expect(playbook).toMatch(/If it can't meet the floor.*don't squeeze it/);
        expect(sections.get("Upload")).toMatch(/Upload copy meets the playbook's quality floor/);
    });
    it("if Zapier refuses, Claude loads the file into Studio before asking Dan to pick it", () => {
        expect(playbook).toMatch(/Backup when Zapier refuses or the file is too big.*every channel\):\*\* Claude loads the file into Studio itself/);
        expect(playbook).toContain("Only if this fails too, ask Dan to pick the file.");
        expect(playbook).not.toContain("where he picks the file");
    });
    it("the old Mac script is never used", () => {
        expect(playbook).toContain("Don't use `_youtube_upload/upload.py`.");
        expect(playbook).not.toContain("Route for a big video");
    });
    it("the upload checks cover the route and the Eastern publish time", () => {
        expect(sections.get("Upload")).toMatch(/through the channel's Zapier workflow/);
        expect(sections.get("Upload")).toMatch(/read back from YouTube after scheduling, in Eastern time/);
    });
});

describe("where files go on DSP TRAVEL", () => {
    it("one titled folder per video, inside its channel's folder, with no number", () => {
        expect(playbook).toContain("`VP Editor/<channel>/<video title>/`");
        expect(playbook).toMatch(/`Script`, `VO`, `Thumbnails`, `_edit` .* and `Old Drafts`/);
        expect(playbook).toMatch(/with \*\*no queue number\*\*/);
        expect(playbook).not.toContain("VP Editor/Projects/<video>");
    });
    it("files go straight in, and a folder is only deleted once the video is live and on Drive", () => {
        expect(playbook).toContain("goes straight into the video's folder");
        expect(playbook).toContain("stay where they are until the video is posted");
        expect(playbook).toMatch(/the video is public on YouTube \(not scheduled or private\), the final video on Drive is the same size/);
        expect(sections.get("After launch")).toMatch(/once the video is public and the finals are confirmed on Drive .* is deleted/);
    });
});

describe("renders and exports go on the shared job list", () => {
    it("the two Macs decide who does each job, and Dan never picks", () => {
        expect(playbook).toMatch(/Renders and exports go on the shared job list.*Dan never picks a Mac/);
        expect(playbook).toContain("`VP Editor/_studio_jobs`");
        expect(playbook).toMatch(/If the list isn't running, render on the main Mac and tell him/);
    });
    it("editing tools stay on the main Mac, and results are checked first", () => {
        expect(playbook).toMatch(/The VP editing tools, Remotion and anything done live in an open app still run on the main Mac/);
        expect(playbook).toMatch(/shared job list.*Check the result before telling Dan it's done/);
    });
    it("the upload copy goes through the list too", () => {
        expect(playbook).toMatch(/Through the shared job list \(`submit.py export --two-pass`\), make an \*\*upload copy/);
    });
});

describe("Dan's process rules from Dec 23 apply to every channel", () => {
    const agents = readFileSync("AGENTS.md", "utf8");
    const narrator = readFileSync("docs/narrator-personality.md", "utf8");
    const scriptChecks = readFileSync("docs/script-checks.md", "utf8");
    it("GitHub is the only rulebook", () => expect(agents).toMatch(/GitHub is the only rulebook/));
    it("never uses Dan's passwords", () => expect(agents).toMatch(/Never use Dan's password manager, Keychain or saved sign-ins/));
    it("scripts pass the friend check and the banned list", () => {
        expect(scriptChecks).toMatch(/say this to a friend\?/);
        expect(scriptChecks).toMatch(/## Banned/);
        expect(sections.get("Script")).toMatch(/friend check/);
    });
    it("no assumed or changed-my-mind moments", () => {
        expect(narrator).toMatch(/No "I assumed" or "I changed my mind" moments/);
        expect(playbook).not.toMatch(/what I assumed/);
    });
    it.each([
        ["revisions are colored until approved", /every revision marks its new words in color.*comes off once he approves/],
        ["thumbnails stay close to the model", /Stay as close to the model as possible.*Change only what our topic needs/],
        ["thumbnails start over", /Start over, don't re-edit/],
        ["famous faces need an obvious link", /instantly see why the person fits the topic/],
        ["voice stays full quality", /WAV in, WAV out/],
        ["review copies have good sound", /at least 160 kb\/s stereo sound/],
        ["Claude picks the music", /Claude picks the music/],
        ["all waiting edits at once, through the job list", /All waiting edits can run at the same time.*no edit may skip it/],
        ["clip jobs never skip the list", /clip conversions and cuts as well as exports.*Never run them directly on the main Mac.*small groups/],
        ["chapters on every video", /Chapters go in every description/],
        ["scheduled videos move to Completed", /Once a video is scheduled.*Projects Completed/],
    ])("%s", (_name, rule) => expect(playbook).toMatch(rule));
});

describe("the drive process Dan approved on Dec 23, 2026", () => {
    it("the Mac gets its rules from GitHub, through the thread", () => {
        expect(playbook).toMatch(/The Mac gets its rules from GitHub, through the thread.*holds setup facts only, never rules/);
    });
    it("sizes are checked with Google itself before anything is deleted", () => {
        expect(playbook).toMatch(/Check sizes with Google itself.*before deleting anything from DSP TRAVEL/);
        expect(sections.get("After launch")).toMatch(/checked with Google itself/);
    });
    it("coach videos are low resolution with good sound and go straight into the post", () => {
        expect(playbook).toMatch(/Coach copies .*low-resolution copy with good sound.*straight into the coach post.*trash it once the video is live/);
    });
    it("the transfer folder is cleared, and folders are renamed when a title changes", () => {
        expect(playbook).toMatch(/_claude_transfer` folder; each thread clears its own files/);
        expect(playbook).toMatch(/When a title changes, rename the video's folder on both drives/);
    });
    it("unnecessary files come off DSP TRAVEL once the project is in Completed", () => {
        expect(playbook).toMatch(/moves to "~ Projects Completed", clear the unnecessary files off DSP TRAVEL/);
        expect(sections.get("Upload")).toMatch(/tests, drafts and old versions come off DSP TRAVEL/);
    });
});

describe("every channel can use vidIQ, except to make content (Dan, Dec 23, 2026)", () => {
    it("is free to use, never makes content, and reads private stats for one channel only", () => {
        expect(playbook).toMatch(/\*\*vidIQ .*every channel can use it freely, without asking, .*except making content/);
        expect(playbook).toMatch(/connected to Statistically Speaking only.*others get theirs from YouTube Studio/);
        expect(playbook).not.toMatch(/vidIQ only when Dan asks/);
    });
});

describe("Claude leaves Dan's Chrome clean (Dan, Dec 16 and 23, 2026)", () => {
    const agents = readFileSync("AGENTS.md", "utf8");
    it("closes tabs and the group after every job, even a failed one, on the Mac too", () => {
        expect(agents).toMatch(/Leave Dan's Chrome clean.*close every tab you opened and end its tab group/);
        expect(agents).toMatch(/before you stop to wait.*when a job fails or stops partway/);
        expect(agents).toMatch(/a session on Dan's Mac follows this for its own tabs/);
    });
    it("names a tab that won't close, and never touches Dan's tabs", () => {
        expect(agents).toMatch(/If a tab won't close:.*tell Dan which one/);
        expect(agents).toMatch(/Only close tabs Claude opened.*Never Dan's own tabs/);
    });
    it("is a checklist step, not only a rule", () => {
        expect(sections.get("Every step that used Chrome")).toMatch(/tab group is gone/);
    });
});

describe("thumbnail options are shown three ways, with titles from the models (Dan, Dec 23 and 25, 2026)", () => {
    it("every title option is a model's title adapted to our content", () => {
        expect(playbook).toMatch(/Every title we offer, spare options included, is a model's title adapted to our content/);
        expect(sections.get("Title")).toMatch(/The same goes for every spare title option/);
    });
    it("a title too close to a big video on the same topic is reworded", () => {
        expect(playbook).toMatch(/Search YouTube for each title.*near-identical video on the same topic has about 50,000 or more views, reword/);
        expect(sections.get("Title")).toMatch(/Each title searched on YouTube.*50,000\+ views was reworded/);
    });
    it("no rule still asks for a changed scene", () => {
        expect(playbook).not.toMatch(/never a near-copy|change the scene|changing the scene/i);
        expect(sections.get("Thumbnail")).toMatch(/as close to the model as possible, adapted to our topic/);
    });
    it("the model sheet names the model's channel and title", () => {
        expect(playbook).toMatch(/\*\*Model sheet:\*\* each of our thumbnails next to its model\. Above the model: its channel name and its video title/);
    });
    it("there is a ClickLab mockup and each thumbnail alone", () => {
        expect(playbook).toMatch(/\*\*ClickLab mockup:\*\*.*\n.*\*\*Each thumbnail on its own,\*\*/);
        expect(sections.get("Thumbnail")).toMatch(/Options shown three ways: a model sheet .*ClickLab mockup, and each thumbnail on its own/);
    });
});
