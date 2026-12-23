// The AI-ism check for every script (docs/script-checks.md, step 1).
// Run: npx tsx src/script-check.ts <script.md>
// MUST FIX: banned wording and close rewordings. It has to go.
// LOOK: patterns that are often AI-sounding and sometimes a good joke. Fix it, or keep it with a reason in
// <script name>.kept.json next to the script: [{ "rule": "...", "line": "the exact line", "why": "..." }]
// A channel can allow or add wording in channel/script-check.json (all parts optional):
// { "allow": ["rule name, or a phrase"], "ban": ["phrase"], "rotate": ["crutch word"] }
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export type Level = "fix" | "look";
export type Issue = { level: Level; rule: string; line: string; what: string };
export type Kept = { rule: string; line: string; why?: string };
export type ChannelWording = { allow?: string[]; ban?: string[]; rotate?: string[] };

const HERE = String.raw`\bhere(?:'s| is| are)`;
const YOU = String.raw`\byou(?:'ve|'d|'ll|'re| are| have| had)?`;
const NOT = String.raw`(?:\w+n't|not|never)`;
const EXTRA = String.raw`(?: (?:probably|might|may|even|still|also|just|be|have|might've|may've|already)){0,3}`;
const any = (...parts: string[]) => new RegExp(parts.join("|"), "i");

/** Banned wording. A hit inside quotation marks is only a "look", because real people's words stay exact. */
const BANNED: { rule: string; re: RegExp; what: string }[] = [
    { rule: "stock phrase", re: any(String.raw`(?:^|[.?!,]\s+|\b(?:and|but|now|well) )to be (?:\w+ly )?(?:fair|honest|clear)\b`, String.raw`\blet me be clear\b`, String.raw`\bin (?:all )?(?:fairness|honesty)\b`, String.raw`\bpolitics aside\b`, String.raw`\b(?:actually|honestly|genuinely|straightforward(?:ly)?)\b`, String.raw`\b(?:one|a) step further\b`), what: "stock phrase" },
    { rule: "hinge line", re: any(String.raw`\bthat(?:'s| was| is) (?:only|just) (?:a )?(?:part|half) of (?:it|the (?:story|problem))\b`, String.raw`\b(?:but|and|now),? here(?:'s| is) where\b`, String.raw`${HERE} where (?:it|things|this|that)\b`, String.raw`${HERE} the (?:\w+ )?(?:thing|kicker|catch|twist|part)\b`, String.raw`\bthat(?:'s| is)(?:n't| not) the whole story\b`, String.raw`\b(?:but|and|now),? here(?:'s| is) what\b`, String.raw`\b(?:wasn't|was not|isn't|is not) the only thing (?:going on|happening)\b`), what: "announces the next point instead of making it" },
    { rule: "about the video", re: any(String.raw`${HERE} how (?:this|it|that)(?: all)? works\b`, String.raw`\bcomes back later\b`, String.raw`\b(?:it|this|that)(?:'ll| will) come back later\b`, String.raw`\b(?:we'll|i'll|we will|i will) (?:come|get|circle) back to (?:that|this|it|him|her|them)\b`, String.raw`\bmore on (?:that|this) (?:later|in a)\b`, String.raw`\bthis is not a trial\b`, String.raw`\bin (?:this|today's) video\b`, String.raw`\b(?:today's|our (?:next|last)) episode\b`), what: "talks about the video" },
    { rule: "guessing about the viewer", re: any(String.raw`${YOU} (?:probably|no doubt|undoubtedly|likely)\b`, String.raw`${YOU} (?:might|may)(?:'ve)?${EXTRA} (?:think|thinking|wonder|wondering|remember|recall|know|expect|assume|guess|guessed|seen|heard|noticed)\b`, String.raw`\bif ${YOU.slice(2)} (?:ever|grew up|grown up|remember|(?:were )?raised|old enough)\b`, String.raw`\bif you were (?:born(?! (?:in|before|after|between|on) (?:\w+ )?(?:\d|nineteen|twenty))|raised|around|alive)\b`, String.raw`\bthere(?:'s| is) a (?:\w+ )?(?:good|decent|fair) chance (?:that )?(?:you|your)\b`, String.raw`\bthere(?:'s| is) a (?:pretty |very |really )?good chance\b`, String.raw`\b(?:chances|odds) are,? (?:that )?(?:you|your)\b`), what: "guesses about the viewer; say the fact or scene directly" },
    { rule: "dramatic nudge", re: any(String.raw`(?:^|[.?!,]\s+)(?:go ahead and )?read that(?: \w+)? again\b`, String.raw`\blet that(?: \w+)? sink in\b`, String.raw`${HERE} what (?:it(?:'s| is)?|that(?:'s| is)?|this(?: is)?) cost(?:s|ing)? you\b`), what: "tells the viewer how to feel" },
    // "So far", "So few" and "So will the kitchen." are fine. A question that opens with "So" isn't.
    { rule: "So opener", re: /(?:^|[.?!]["']?\s+)["']?So\b(?!-)(?! (?:much|many|few|little|far|long)\b)(?! \w+ (?:was|were|is|are|did)\b[^.?!]* that\b)(?! (?:will|would|did|do|does|is|are|was|were|has|had|can|could)\b[^.?!]*\.)/, what: 'starts a sentence with "So"' },
    { rule: "mentions the coach", re: /\bmy coach\b|\ba coach (of mine|i know)\b|\bsomeone i know\b/i, what: "never mention Dan's coach" },
];

/** Usually fine, but close enough to banned wording to check. */
const MAYBE: { rule: string; re: RegExp; what: string }[] = [
    { rule: "stock phrase", re: /\bto be (\w+ly )?(fair|honest|clear)\b/i, what: "fine when it's meant literally" },
    { rule: "hinge line", re: any(String.raw`${HERE} where\b`), what: "fine for a real place" },
    { rule: "about the video", re: /\bepisode\b/i, what: "fine for a real show, never for this video" },
    { rule: "guessing about the viewer", re: any(String.raw`${YOU} (?:must|could)(?:'ve)?${EXTRA} (?:think|wonder|remember|recall|know|expect|assume|guess|seen|heard|noticed)\b`, String.raw`\bwe've all\b`, String.raw`\bif you were born\b`), what: "may be a guess about the viewer" },
    { rule: "mentions the coach", re: /\bour coach\b/i, what: "fine in a sports story, never Dan's coach" },
];

/** Shapes that need a person's judgment. */
const SHAPES: { rule: string; re: RegExp; what: string }[] = [
    { rule: "not X, it's Y", re: new RegExp(String.raw`\b${NOT}\b[^.?!]{2,70}[.,;] (it|that|this|they|he|she)('s|'re| is| was| were| are)\b|\b${NOT} [^.?!]{2,50}, but (a|an|the)\b|^(not|nobody|no one)\b[^.?!]*, (they |he |she |it |we )?just\b|^not (from|to|because|just|for|some|a|the)\b|\bwas never the problem\b`, "i"), what: "sounds like \"not X, it's Y\", which is banned; keep only a plain fact" },
    { rule: "made-up saying", re: /\b(nobody (has )?ever|no one (has )?ever|i've never (met|seen)|there's nothing (like|quite)|nothing says|never (ask|trust|bet|underestimate)|tends? to|the (funny )?thing about|you don't just)\b|\ba way of \w+ing\b|\bfunny how\b/i, what: "sounds like a made-up saying; say what happened or make a real joke" },
    { rule: "stock aside", re: /\bin plain english\b|\bsound familiar\b|\bstay with me\b|\bit gets (worse|better|dumber|weirder)\b|\bturns out\b|\blittle did\b/i, what: "stock aside; keep at most one in a script" },
    { rule: "colon reveal", re: /[a-z"']: ["']?[A-Za-z]/, what: "colon used for a reveal" },
    { rule: "list of three", re: /\b[\w'-]+(?: [\w'-]+){0,2}, (?!and\b|but\b|which\b|who\b|so\b|went\b|[A-Z\d])[\w'-]+(?: [\w'-]+){0,2},? and (?!(?:I|it|they|he|she|we|you|there|in|at|by|on)\b)[\w'-]+/, what: "list of three" },
];

const VERB = new RegExp(
    String.raw`'(s|re|ve|ll|d|m)\b|\w+n't\b|\b(is|are|am|was|were|be|been|do|does|did|has|have|had|can|could|will|would|should|might|may|must|get|gets|got|go|goes|went|make|makes|made|say|says|said|take|takes|took|come|comes|came|see|saw|sees|know|knows|knew|give|gives|gave|ran|run|runs|fell|fall|falls|brought|bring|split|set|sets|put|puts|kept|keep|keeps|paid|pay|pays|stood|stand|sat|sit|sits|sold|sell|bought|buy|built|build|lost|lose|won|win|found|find|told|tell|held|hold|left|leave|cost|costs|began|grew|wrote|spent|sent|met|led|meant|felt|heard|hit|cut|let|shut|quit|rose|drove|broke|reuse|mark|chose|spoke|thought|taught|caught|fought|became|hid|load|look|start|starts|stop|works?|likes?|loves?|needs?|wants?|wait|guess|save|fill|\w{3,}ed)\b`,
    "i",
);
/** Short live reactions are how the narrator talks, so they don't count as fragments. */
const REACTION = /^(wait|amen|oh|oops|well|yes|no|yep|nope|sure|well, sure|okay|good for (him|her|them)|sorry|hold on|(my|the) verdict)[.?,]*$/i;
const COMPARISON = /\b(that's like|like (a|an|the|somebody|someone|calling|\w+ing)\b|the way (my|a|your)|as \w+ as (a|an|the))\b/i;
const plain = (s: string) => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\*\*|__/g, "");
const count = (s: string) => s.split(/\s+/).filter(Boolean).length;

/** The words the narrator says, as sections of paragraphs. No headings, [notes] or italic side notes. */
export function sections(script: string): string[][] {
    const text = plain(script)
        .replace(/\[[^\]]*\]/g, "")
        .split("\n")
        .map((l) => (/^\s*(#+\s|-{3,}\s*$|={3,}|_{3,}|\*{3,})/.test(l) ? "\u0000" : /^\s*(>|\*[^*]+\*\s*$|_[^_]+_\s*$)/.test(l) ? "" : l.replace(/^\s*[-*•]\s+/, "").trim()))
        .join("\n");
    return text
        .split("\u0000")
        .map((s) => s.split(/\n\s*\n/).map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean))
        .filter((s) => s.length);
}

/** Splits on sentence ends, not on "D.C.", "George H.W. Bush", "Mr." or a trailing "...". */
export function sentences(paragraph: string): string[] {
    const DOT = "\u0001";
    return paragraph
        .replace(/\.{3}/g, DOT.repeat(3))
        .replace(/\b((?:[A-Z]\.){2,}|(?:Mr|Mrs|Ms|Dr|St|Jr|Sr|vs|No)\.)(?= [\w"])/g, (m) => m.replaceAll(".", DOT))
        .split(/(?<=[.?!]["')]?)\s+/)
        .map((s) => s.replaceAll(DOT, ".").trim())
        .filter(Boolean);
}

/** Inside a spoken quote? A mark right after a number, with no quote open, is inches (6"). */
function inQuote(paragraph: string, at: number): boolean {
    let open = false;
    for (let i = 0; i < at; i++) if (paragraph[i] === '"' && (open || !/\d/.test(paragraph[i - 1] ?? ""))) open = !open;
    return open;
}
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const wordsRe = (s: string, flags: string) => new RegExp(`${/^\w/.test(s) ? "(?<!\\w)" : ""}${escape(plain(s))}${/\w$/.test(s) ? "(?!\\w)" : ""}`, flags);

/** "The problem wasn't the engine. The problem was the paint." */
const sameSubject = (a: string, b: string) => {
    const m = a.match(/^(.{3,40}?) (?:isn't|wasn't|aren't|weren't|is not|was not)\b/i);
    return !!m && new RegExp(`^${escape(m[1])} (is|was|are|were)\\b`, "i").test(b);
};

/** Every rule name a channel can allow. */
export const RULES = [...new Set([...BANNED, ...SHAPES].map((r) => r.rule)), "choppy fragment", "neat short ending", "too many comparisons", "same opener", "same joke shape", "too many teaser questions"];

export function checkScript(script: string, own: ChannelWording = {}): Issue[] {
    const out: Issue[] = [];
    const add = (level: Level, rule: string, line: string, what: string) => {
        if (!own.allow?.includes(rule) && !out.some((i) => i.rule === rule && i.line === line)) out.push({ level, rule, line, what });
    };
    const parts = sections(script);
    const all: string[] = [];
    let sinceComparison = Infinity;
    let teasers = 0;
    const banned = [
        ...BANNED.map((b) => ({ ...b, level: "fix" as Level })),
        ...(own.ban ?? []).filter((p) => p.trim()).map((p) => ({ rule: "banned on this channel", re: wordsRe(p, "i"), what: `"${p}"`, level: "fix" as Level })),
        ...MAYBE.map((b) => ({ ...b, level: "look" as Level })),
    ];
    for (const section of parts) {
        for (const p of section) {
            const lines = sentences(p);
            all.push(...lines);
            for (const { rule, re, what, level } of banned)
                for (const m of p.matchAll(new RegExp(re.source, re.flags + "g"))) {
                    // Step past the end of the sentence before, which a "So" match can include.
                    const at = m.index + m[0].length - 1;
                    let from = 0;
                    const line = lines.find((s) => {
                        from = p.indexOf(s, from) + s.length;
                        return at < from;
                    });
                    if (own.allow?.some((a) => m[0].toLowerCase().includes(a.toLowerCase()))) continue;
                    const quoted = inQuote(p, at);
                    add(quoted ? "look" : level, rule, line ?? p, quoted ? `${what}, inside quotation marks; keep only if it's someone's exact words` : what);
                }
            lines.forEach((s, i) => {
                // The shape can run across two sentences: "It isn't X. It's Y."
                for (const { rule, re, what } of SHAPES) if (re.test(s) || (rule === "not X, it's Y" && i + 1 < lines.length && s.length < 90 && new RegExp(String.raw`\b(isn't|wasn't|aren't|weren't|not)\b`, "i").test(s) && (/^(it|that|this|they)('s|'re| is| was| were| are)\b/i.test(lines[i + 1]) || sameSubject(s, lines[i + 1])))) add("look", rule, s, what);
                const n = count(s);
                const quote = s.startsWith('"');
                if (n <= 9 && !quote && !s.endsWith("?") && !VERB.test(s) && !REACTION.test(s)) add("look", "choppy fragment", s, "no verb; join it to the sentence next to it");
                else if (i > 0 && i === lines.length - 1 && n <= 7 && !quote && !s.endsWith("?") && !REACTION.test(s)) add("look", "neat short ending", s, "short line that wraps up the paragraph");
                if (COMPARISON.test(s)) {
                    if (sinceComparison < 60) add("look", "too many comparisons", s, `comes ${sinceComparison} words after the last comparison`);
                    sinceComparison = 0;
                } else sinceComparison += n;
            });
            const first = lines.map((s) => s.replace(/^["']+/, "").split(/[\s,]+/)[0].toLowerCase());
            for (let i = 2; i < first.length; i++) if (first[i] === first[i - 1] && first[i] === first[i - 2] && first[i] !== first[i - 3]) add("look", "same opener", lines[i - 2], `three sentences in a row start with "${first[i]}"`);
            const ands = first.filter((w) => w === "and").length;
            if (ands >= 3 || (ands === 2 && first.length <= 4)) add("look", "same opener", lines[first.indexOf("and")], `${ands} of the ${first.length} sentences in this paragraph start with "And"`);
        }
        if (section.at(-1)?.endsWith("?")) teasers++;
    }
    const nows = all.filter((s) => /^Now,/.test(s));
    if (nows.length > 1) for (const s of nows) add("look", "same opener", s, `"Now," opens ${nows.length} sentences in this script`);
    for (const lead of [/\bthat's like\b/i, /\bthe way (my|a|your)\b/i, /\bimagine\b/i]) {
        const hits = all.filter((s) => lead.test(s));
        if (hits.length > 1) for (const s of hits.slice(1)) add("look", "same joke shape", s, "this joke setup was already used");
    }
    if (teasers > 2) add("fix", "too many teaser questions", "whole script", `${teasers} sections end on a question; two is the most`);
    for (const w of own.rotate ?? []) {
        const hits = all.filter((s) => wordsRe(w, "i").test(s));
        if (hits.length > 2) add("look", "crutch word", hits[2], `"${w}" is in ${hits.length} sentences`);
    }
    return out;
}

/** Takes out the looks that were kept for a stated reason. Banned wording can never be kept. If a line changes, its reason stops counting. */
export const open = (issues: Issue[], kept: Kept[]) =>
    issues.filter((i) => i.level === "fix" || !kept.some((k) => k.rule === i.rule && plain(k.line ?? "").trim() === i.line && (k.why ?? "").trim().length >= 10));

function main(file: string): number {
    const keptFile = file.replace(/\.\w+$/, "") + ".kept.json";
    const kept: Kept[] = existsSync(keptFile) ? JSON.parse(readFileSync(keptFile, "utf8")) : [];
    const ownFile = "channel/script-check.json";
    const own: ChannelWording = existsSync(ownFile) ? JSON.parse(readFileSync(ownFile, "utf8")) : {};
    const script = readFileSync(file, "utf8");
    if (!sections(script).length) throw new Error(`No script text found in ${file}`);
    const issues = checkScript(script, own);
    const left = open(issues, kept);
    for (const level of ["fix", "look"] as const) {
        const list = left.filter((i) => i.level === level);
        console.log(`\n${level === "fix" ? "MUST FIX" : "FIX, OR KEEP WITH A REASON"}: ${list.length}`);
        for (const i of list) console.log(`  [${i.rule}] ${i.line}\n      ${i.what}`);
    }
    console.log(`\nKept with a reason: ${issues.length - left.length}.`);
    console.log(left.length ? "NOT READY for the fresh read." : "READY for the fresh read (docs/script-checks.md, step 2).");
    return left.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    if (!process.argv[2]) throw new Error("Which script? npx tsx src/script-check.ts <script.md>");
    process.exit(main(process.argv[2]));
}
