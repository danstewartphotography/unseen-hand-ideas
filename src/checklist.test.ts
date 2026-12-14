// Dan's rule: every workflow step has checks Claude runs before Dan sees the work.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const checklist = readFileSync("docs/video-checklist.md", "utf8");
const playbook = readFileSync("docs/youtube-playbook.md", "utf8");

const steps = ["Idea", "Title", "Thumbnail", "Script", "Voiceover", "Editor brief", "Edit", "Upload", "After launch"];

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
