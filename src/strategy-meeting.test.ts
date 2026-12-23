// Dan's rule: a team of agents meets every Monday to decide the channel's direction.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const meeting = readFileSync("docs/strategy-meeting.md", "utf8");

describe("Monday strategy meeting", () => {
    it.each(["Chair", "Analyst", "Researcher", "Designer", "Producer", "Skeptic"])("has a %s seat", (seat) => {
        expect(meeting).toContain(`| **${seat}** |`);
    });
    it("leaves YouTube changes to Dan", () => expect(meeting).toMatch(/\*\*Dan decides:\*\* anything on YouTube/));
    it("keeps private numbers out of this public repo", () => expect(meeting).toMatch(/saved in the private project files .*never here/));
    it.each(["docs/video-checklist.md", "AGENTS.md"])("%s points to it", (file) => {
        expect(readFileSync(file, "utf8")).toContain("docs/strategy-meeting.md");
    });
});
