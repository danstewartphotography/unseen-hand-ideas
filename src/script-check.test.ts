// Dan's rule (Dec 23, 2026): the AI-ism check is a program plus a fresh reader, and patterns are flagged, not banned.
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { checkScript, open, RULES, sentences } from "./script-check";

const has = (script: string, rule: string, level?: "fix" | "look", own = {}) => checkScript(script, own).some((i) => i.rule === rule && (!level || i.level === level));
const doc = readFileSync("docs/script-checks.md", "utf8");

describe("banned wording must go", () => {
    it.each([
        ["To be fair, the old one leaked.", "stock phrase"],
        ["In fairness, the old one leaked.", "stock phrase"],
        ["It actually worked.", "stock phrase"],
        ["But that's only part of it.", "hinge line"],
        ["But here's where the money comes in.", "hinge line"],
        ["Here's the thing, it was closed.", "hinge line"],
        ["Here's how this works.", "about the video"],
        ["The bridge comes back later.", "about the video"],
        ["You probably own one.", "guessing about the viewer"],
        ["You might think it was closed.", "guessing about the viewer"],
        ["You might remember the old ads.", "guessing about the viewer"],
        ["You may have seen the old ads.", "guessing about the viewer"],
        ["If you grew up in Ohio, it was everywhere.", "guessing about the viewer"],
        ["Read that again.", "dramatic nudge"],
        ["Here's what it's costing you.", "dramatic nudge"],
        ["The shop closed. So they left.", "So opener"],
        ["My coach told me about it.", "mentions the coach"],
    ])("%s", (line, rule) => expect(has(line, rule, "fix")).toBe(true));
    it.each(
        "You're probably wondering why.|You might've seen the ads.|You might still remember the ads.|You may have even seen the ads.|There's a pretty good chance you own one.|There is a good chance you own one.|Chances are you own one.|If you were raised in Ohio, you had one.|If you're old enough to remember it, you had one.|But that's only a part of it.|That's only part of it.|Now here's where it changed.|But here is where it gets good.|Here is the thing.|The war was not the only thing going on.|Here is how this works.|Here's how it all works.|In today's video, we meet him.|Read that one again.|Let that number sink in.|Here's what it costs you.|In all honesty, it leaked.|To be perfectly honest, it leaked.|Ford took the idea one step further.|A coach of mine told me.|So did it work?|So is the bridge safe?|- So they left.|Odds are you own one.|You're likely wondering why.|Let me be clear.|Here's the crazy part.|That's not the whole story.|If you were born in Ohio, you had one.|Well, to be fair, it leaked.".split("|"),
    )("rewording: %s", (line) => expect(checkScript(line).some((i) => i.level === "fix")).toBe(true));
    it.each(
        "This episode of the show aired in 1996.|In the last episode of the show, they all go to jail.|The company came back later with a better offer.|We'll get back to work on Monday.|You must know the code to open the door.|You could guess the weight and win a ham.|There's a fair chance of rain.|We've all paid for it.|And that was just the start of the war.|It wasn't the only thing that broke.|So few people showed up that the shop closed.|So long, Studebaker.|So-called experts signed off on it.|So did the mayor.|So will the kitchen.|Our coach was late.|The FCC required broadcasters to be fair.|He wanted to be honest with the workers.|The label had to be clear enough to read.|Here's where Ford built the first plant.|She read that again and called a lawyer.|In this episode, Lucy works at a chocolate factory.|On the last episode, the bar closes.|If you were born in 1965, your full retirement age is 67.|So popular was the car that dealers ran out.|So great was the demand that they built a second plant.".split("|"),
    )("normal line: %s", (line) => expect(checkScript(line).filter((i) => i.level === "fix")).toEqual([]));
    it("an inch mark isn't a quote, and a quote can run over two paragraphs", () => {
        expect(has('The sign was 6" wide. It actually worked.', "stock phrase", "fix")).toBe(true);
        expect(has('The pipe was 6", and it actually broke.', "stock phrase", "fix")).toBe(true);
        expect(has('The TV was 19" Zenith. It actually broke.', "stock phrase", "fix")).toBe(true);
        expect(has('The pipe was 6".\n\nIt was fine for a year.\n\nIt actually broke.', "stock phrase", "fix")).toBe(true);
        expect(has('He said, "It cost $6." It actually broke.', "stock phrase", "fix")).toBe(true);
        expect(has('He said, "I was born in 1965" and it actually broke.', "stock phrase", "fix")).toBe(true);
        expect(has('The pipe was 6" wide. The mayor said, "We actually lost money."', "stock phrase", "fix")).toBe(false);
        expect(has('The mayor said, "We lost it all.\n\n"We actually lost the bridge."', "stock phrase", "fix")).toBe(false);
        expect(has('The mayor said, "We lost it all."\n\nIt actually worked.', "stock phrase", "fix")).toBe(true);
    });
    it("a line that starts with #1 is still read", () => expect(has("#1 in America, and it actually sold.", "stock phrase", "fix")).toBe(true));
    it("a curly apostrophe or bold text doesn't hide it", () => expect(has("**Here’s how this works.**", "about the video", "fix")).toBe(true));
    it("a real person's quote is only a look", () => {
        expect(has('The mayor said, "We actually lost money."', "stock phrase", "fix")).toBe(false);
        expect(has('The mayor said, "We actually lost money."', "stock phrase", "look")).toBe(true);
    });
    it("points to the right sentence", () => {
        expect(checkScript("He sold the shop. It actually worked. Then he left town.").find((i) => i.rule === "stock phrase")?.line).toBe("It actually worked.");
        expect(checkScript("The shop closed. So they left. Then it rained.").find((i) => i.rule === "So opener")?.line).toBe("So they left.");
    });
    it("leaves normal lines alone", () => {
        const fine = "So far, the city had paid for two bridges. When a sitcom makes fun of your law, you might have a problem. The next video is about the third bridge.";
        expect(checkScript(fine).filter((i) => i.level === "fix")).toEqual([]);
    });
    it("no more than two sections end on a question", () => {
        const three = ["He left town. Where did he go?", "She sold it. Who bought it?", "They dug it up. What was in it?"].join("\n\n---\n\n");
        expect(has(three, "too many teaser questions", "fix")).toBe(true);
        expect(has(three.split("\n\n---\n\n").slice(1).join("\n\n---\n\n"), "too many teaser questions")).toBe(false);
    });
});

describe("patterns are flagged, not banned", () => {
    it.each([
        ["They hired new people. About ninety of them.", "choppy fragment"],
        ["The town paid for the whole bridge in cash. And it still leaked.", "neat short ending"],
        ["Nobody ever asked a bridge to dance.", "made-up saying"],
        ["I've never met a bridge that paid for itself.", "made-up saying"],
        ["Money has a way of finding the exit.", "made-up saying"],
        ["Now, the bridge was closed. The town was mad. Now, the mayor had a plan.", "same opener"],
        ["And the bridge closed. And the town was mad. And the mayor left.", "same opener"],
        ["The bridge folded like a lawn chair. The mayor ran like a man on fire.", "too many comparisons"],
        ["That's like paying for rain. The town voted on it in the spring and the mayor signed it. That's like buying a used match.", "same joke shape"],
        ["They wanted cheap, fast and quiet bridges.", "list of three"],
        ["The town got one thing: debt.", "colon reveal"],
        ["It wasn't a bridge. It was a bill.", "not X, it's Y"],
        ["The problem wasn't the engine. The problem was the paint.", "not X, it's Y"],
        ["Nobody wanted water, they just wanted power.", "not X, it's Y"],
        ["It's not a car, but a bill.", "not X, it's Y"],
        ["It isn't a bridge, it's a bill.", "not X, it's Y"],
    ])("%s", (line, rule) => {
        expect(has(line, rule, "look")).toBe(true);
        expect(has(line, rule, "fix")).toBe(false);
    });
    it("live reactions aren't fragments", () => expect(checkScript("Wait. The bridge cost more than the town did. Well, sure.").filter((i) => i.rule === "choppy fragment")).toEqual([]));
    it("headings and [notes] aren't part of the script", () => expect(checkScript("## So here's how this works\n\n[Show: actually a bridge]\n\nThe town closed the bridge in the spring.")).toEqual([]));
    it("initials don't end a sentence", () => expect(sentences("President George H.W. Bush signed it. D.C. went first... and Ohio followed.")).toEqual(["President George H.W. Bush signed it.", "D.C. went first... and Ohio followed."]));
});

describe("keeping a line takes a reason", () => {
    const script = "Nobody ever asked a bridge to dance. It actually worked.";
    const issues = checkScript(script);
    const line = "Nobody ever asked a bridge to dance.";
    const left = (why: string, l = line) => open(issues, [{ rule: "made-up saying", line: l, why }]).map((i) => i.rule);
    it("a reason clears it", () => expect(left("Dan picked this joke himself")).not.toContain("made-up saying"));
    it("a missing reason doesn't", () => expect(open(issues, [{ rule: "made-up saying", line }]).length).toBe(issues.length));
    it("a bare ok doesn't", () => expect(left("ok")).toContain("made-up saying"));
    it("a changed line has to be judged again", () => expect(left("Dan picked this joke himself", "Nobody ever asked a bridge to sing.")).toContain("made-up saying"));
    it("banned wording can't be kept", () => expect(open(issues, [{ rule: "stock phrase", line: "It actually worked.", why: "I like how it sounds" }]).map((i) => i.rule)).toContain("stock phrase"));
});

describe("each channel can set its own wording", () => {
    it("allows, bans and rotates", () => {
        expect(has("So they left.", "So opener", undefined, { allow: ["So opener"] })).toBe(false);
        expect(has("To be fair, it leaked.", "stock phrase", undefined, { allow: ["to be fair"] })).toBe(false);
        expect(has("It actually leaked.", "stock phrase", "fix", { allow: ["to be fair"] })).toBe(true);
        expect(checkScript("The bridge fell into the river.", { ban: [""] })).toEqual([]);
        expect(has("Trust me, it leaked.", "banned on this channel", "fix", { ban: ["trust me"] })).toBe(true);
        expect(has("The bridge fell\u2014then the mayor did.", "banned on this channel", "fix", { ban: ["\u2014"] })).toBe(true);
        expect(has("The loud bridge fell. A loud crowd came. The loud mayor left.", "crutch word", "look", { rotate: ["loud"] })).toBe(true);
    });
    it("this channel's file only allows rules that exist", () => {
        if (!existsSync("channel/script-check.json")) return;
        const own = JSON.parse(readFileSync("channel/script-check.json", "utf8"));
        expect(Object.keys(own).every((k) => ["allow", "ban", "rotate"].includes(k))).toBe(true);
        // A capitalized or multi-word rule name with a typo would silently allow nothing.
        for (const a of own.allow ?? []) expect(RULES.includes(a) || checkScript(a).length > 0, a).toBe(true);
    });
});

describe("the written rules match", () => {
    it("the program, the fresh reader, the friend check and the report to Dan", () => {
        expect(doc).toMatch(/npx tsx src\/script-check\.ts/);
        expect(doc).toMatch(/a separate Claude that didn't write the script/);
        expect(doc).toMatch(/what the checks changed and what was kept/);
        expect(doc).toMatch(/Don't flatten the humor/);
        expect(readFileSync("docs/video-checklist.md", "utf8")).toMatch(/`src\/script-check\.ts` says READY/);
        expect(readFileSync("docs/youtube-playbook.md", "utf8")).toMatch(/with the script-check program/);
    });
});
