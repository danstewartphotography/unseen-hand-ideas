// Dan's Unseen Hand-only edit rules (Dec 23, 2026) stay in the channel's style file.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const style = readFileSync("docs/channels/unseen-hand-style.md", "utf8");

describe("The Unseen Hand's own edit rules", () => {
    it("moving footage comes before stills", () => expect(style).toMatch(/Moving footage first.*only when no footage of the moment exists/));
    it("no shot runs over 6 s, with named exceptions", () => expect(style).toMatch(/no shot over 6 s except interview clips/));
    it("text goes over footage and shows right away", () => {
        expect(style).toMatch(/Text goes over footage and shows right away.*No text slides on black/);
        expect(style).toMatch(/readable within about 0\.2 s/);
    });
    it("stand-in photos never mislead", () => expect(style).toMatch(/No misleading stand-ins.*must not look like a different event, era or group/));
    it("no end-screen section", () => {
        expect(style).toContain("No end-screen section");
        expect(style).not.toContain("end screen in the last 20 s");
    });
});
