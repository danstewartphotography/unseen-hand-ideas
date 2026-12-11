// Writes STATUS.md: the one page Dan reads. Run with `npm run report`.
import fs from "node:fs";
import path from "node:path";
import { type Idea, loadIdeas, queueOf } from "./ideas";
import { checkMissedWindows } from "./rules";

const PROOF_RANK = { strong: 0, moderate: 1, weak: 2, unchecked: 3 } as const;

export function buildReport(ideas: Idea[], today: string): string {
    const queue = queueOf(ideas);
    const missed = checkMissedWindows(ideas, today);
    const noFramework = ideas.filter((i) => i.status === "queued" && i.framework === "unassigned").length;
    const noFit = ideas.filter((i) => i.status === "queued" && i.audience_fit === "unrated").length;
    const backlog = ideas
        .filter((i) => i.status === "backlog" || i.status === "hold")
        .sort((a, b) => PROOF_RANK[a.proof ?? "unchecked"] - PROOF_RANK[b.proof ?? "unchecked"]);
    const count = (s: string) => ideas.filter((i) => i.status === s).length;
    const window = (i: Idea) => (i.window_end ? `${i.window_start ? `${i.window_start} to ` : "by "}${i.window_end}` : "any time");

    return [
        "# Unseen Hand idea bank: status",
        "",
        `_Generated ${today} from the files in \`ideas/\`. Don't edit by hand; run \`npm run report\`._`,
        "",
        `**${count("published")}** published · **${count("queued")}** in the queue · **${count("backlog")}** in backlog · **${count("hold")}** on hold · **${count("skip")}** skipped`,
        "",
        "## Needs Dan's attention",
        "",
        ...(missed.length ? missed.map((m) => `- ${m}`) : ["- No missed date windows."]),
        ...(noFramework ? [`- ${noFramework} of ${queue.length} queued ideas have no Faithful / Fallen / Moral Secularist label yet.`] : []),
        ...(noFit ? [`- ${noFit} of ${queue.length} queued ideas have no audience-fit rating yet.`] : []),
        "",
        "## Production queue",
        "",
        "| # | Title | Lane | Shape | Proof | Window |",
        "|---|---|---|---|---|---|",
        ...queue.map((i) => `| ${i.queue} | ${i.title} | ${i.lane} | ${i.shape} | ${i.proof} | ${window(i)} |`),
        "",
        "## Backlog (best proof first)",
        "",
        "| Idea | Status | Proof |",
        "|---|---|---|",
        ...backlog.map((i) => `| ${i.title} | ${i.status} | ${i.proof} |`),
        "",
    ].join("\n");
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Detroit" });
    fs.writeFileSync(path.join(import.meta.dirname, "..", "STATUS.md"), buildReport(loadIdeas(), today));
    console.log("STATUS.md written");
}
