// Dan's "~ Packaging & Script Rotation Rules" (approved Nov 27, 2026), written as code.
// Each function returns a list of problems. Empty list = rule is met.
import { AUDIENCE_FIT, FRAMEWORK, type Idea, LANES, PROOF, SHAPES, STATUSES } from "./ideas";

export const MAX_TITLE_LENGTH = 60;
const WINDOW = 10;

/** Every idea file has valid fields. */
export function checkFields(ideas: Idea[]): string[] {
    const problems: string[] = [];
    for (const i of ideas) {
        const bad = (field: string) => problems.push(`${i.file}: bad or missing "${field}"`);
        if (!i.title) bad("title");
        if (!STATUSES.includes(i.status)) bad("status");
        if (!FRAMEWORK.includes(i.framework)) bad("framework");
        if (!AUDIENCE_FIT.includes(i.audience_fit)) bad("audience_fit");
        if (i.proof !== undefined && !PROOF.includes(i.proof)) bad("proof");
        if (i.status === "queued" || i.status === "published") {
            if (!i.lane || !LANES.includes(i.lane)) bad("lane");
            if (!i.shape || !SHAPES.includes(i.shape)) bad("shape");
        }
        if (i.status === "queued" && !Number.isInteger(i.queue)) bad("queue");
    }
    return problems;
}

/** No two queued ideas share a queue number; no title appears twice. */
export function checkDuplicates(ideas: Idea[]): string[] {
    const problems: string[] = [];
    const seen = new Map<string, string>();
    for (const i of ideas) {
        const keys = [`title:${i.title.toLowerCase()}`, ...(i.status === "queued" ? [`queue:${i.queue}`] : [])];
        for (const k of keys) {
            if (seen.has(k)) problems.push(`${i.file} duplicates ${seen.get(k)} (${k})`);
            else seen.set(k, i.file);
        }
    }
    return problems;
}

/** Titles: under 60 characters (queued ideas only). */
export function checkTitleLength(queue: Idea[]): string[] {
    return queue.filter((i) => i.title.length >= MAX_TITLE_LENGTH).map((i) => `#${i.queue} title is ${i.title.length} characters (must be under ${MAX_TITLE_LENGTH})`);
}

/** Titles: a new title never uses the same shape as either of the two videos before it. */
export function checkShapeRepeat(queue: Idea[]): string[] {
    const problems: string[] = [];
    queue.forEach((i, n) => {
        for (const prev of queue.slice(Math.max(0, n - 2), n)) {
            if (prev.shape === i.shape && !(i.series && prev.series === i.series)) problems.push(`#${i.queue} uses title shape ${i.shape}, same as #${prev.queue}`);
        }
    });
    return problems;
}

/** Lanes: never the same lane on two videos in a row. */
export function checkLaneRepeat(queue: Idea[]): string[] {
    return queue.slice(1).flatMap((i, n) => (queue[n].lane === i.lane ? [`#${i.queue} and #${queue[n].queue} are both "${i.lane}"`] : []));
}

/** Counts per rolling window of 10. Shapes: max 3 per 10. Lanes: "about 3", so max 3 per 10 here too.
 *  Dan's rule (2026-12-11): a queue shorter than 10 is checked as one window. */
function checkMaxPerWindow(queue: Idea[], key: "shape" | "lane", max: number): string[] {
    const problems = new Set<string>();
    const size = Math.min(WINDOW, queue.length);
    for (let s = 0; size > 0 && s + size <= queue.length; s++) {
        const counts = new Map<string, number>();
        const seenSeries = new Set<string>();
        for (const i of queue.slice(s, s + size)) {
            // A proven series counts once toward the shape cap, however many videos it has.
            if (key === "shape" && i.series) {
                if (seenSeries.has(i.series)) continue;
                seenSeries.add(i.series);
            }
            counts.set(i[key]!, (counts.get(i[key]!) ?? 0) + 1);
        }
        for (const [value, c] of counts) {
            if (c > max) problems.add(`${key} "${value}" is used ${c} times in #${queue[s].queue}-#${queue[s + size - 1].queue} (max ${max} per ${WINDOW})`);
        }
    }
    return [...problems];
}
export const checkShapeCap = (queue: Idea[]) => checkMaxPerWindow(queue, "shape", 3);
export const checkLaneCap = (queue: Idea[]) => checkMaxPerWindow(queue, "lane", 3);

/** Date windows: a dated idea whose window has passed must be moved to next year, not published late. */
export function checkMissedWindows(ideas: Idea[], today: string): string[] {
    return ideas
        .filter((i) => (i.status === "queued" || i.status === "backlog") && i.window_end && i.window_end < today)
        .map((i) => `${i.queue ? `#${i.queue} ` : ""}"${i.title}" missed its window (${i.window_end}). Move it to next year's window.`);
}

/** Every queued idea has a framework label: The Faithful, The Fallen or The Moral Secularist (Issue #3). */
export function checkFrameworkLabel(queue: Idea[]): string[] {
    return queue.filter((i) => i.framework === "unassigned").map((i) => `#${i.queue} "${i.title}" has no Faithful / Fallen / Moral Secularist label`);
}

/** Every queued idea has an audience-fit rating (high / medium / low) from docs/audience-profile.md (Issue #4). */
export function checkAudienceFit(queue: Idea[]): string[] {
    return queue.filter((i) => i.audience_fit === "unrated").map((i) => `#${i.queue} "${i.title}" has no audience-fit rating`);
}

/** Dan's rule (2026-12-11): a queued idea needs real proof (moderate or strong) and an audience fit above low.
 *  Anything weaker goes back to the backlog, never deleted. */
export function checkQueueQuality(queue: Idea[]): string[] {
    const problems: string[] = [];
    for (const i of queue) {
        if (i.audience_fit === "low") problems.push(`#${i.queue} "${i.title}" has low audience fit; move it to the backlog`);
        if (i.proof !== "moderate" && i.proof !== "strong") problems.push(`#${i.queue} "${i.title}" has ${i.proof ?? "no"} proof; move it to the backlog`);
    }
    return problems;
}
