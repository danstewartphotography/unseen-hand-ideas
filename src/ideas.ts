import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const LANES = ["Pulpit & Scandal", "Faith & Power", "Famous Faith", "Saints & Relics", "Faith Under Pressure"] as const;
export const SHAPES = ["A", "B", "C", "D", "E", "F"] as const;
export const STATUSES = ["published", "queued", "backlog", "hold", "skip"] as const;
export const PROOF = ["strong", "moderate", "weak", "unchecked"] as const;
export const FRAMEWORK = ["The Faithful", "The Fallen", "The Moral Secularist", "unassigned"] as const;
export const AUDIENCE_FIT = ["high", "medium", "low", "unrated"] as const;

export type Idea = {
    file: string;
    title: string;
    status: (typeof STATUSES)[number];
    queue?: number;
    lane?: (typeof LANES)[number];
    shape?: (typeof SHAPES)[number];
    framework: (typeof FRAMEWORK)[number];
    audience_fit: (typeof AUDIENCE_FIT)[number];
    proof?: (typeof PROOF)[number];
    window_start?: string | null;
    window_end?: string | null;
    views?: number;
    drive?: string | null;
    /** A proven winning format run as a series; shape checks allow repeats within one series and count it once toward the cap. */
    series?: string;
};

export const IDEAS_DIR = path.join(import.meta.dirname, "..", "ideas");

export function loadIdeas(dir = IDEAS_DIR): Idea[] {
    return fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(".md"))
        .sort()
        .map((file) => ({ file, ...(matter(fs.readFileSync(path.join(dir, file), "utf8")).data as Omit<Idea, "file">) }));
}

export const queueOf = (ideas: Idea[]) =>
    ideas.filter((i) => i.status === "queued").sort((a, b) => (a.queue ?? 0) - (b.queue ?? 0));
