// The quality gate runs these on every change. If one fails, the change can't be merged.
import { describe, expect, it } from "vitest";
import { type Idea, loadIdeas, queueOf } from "./ideas";
import {
    checkAudienceFit,
    checkDuplicates,
    checkFields,
    checkFrameworkLabel,
    checkLaneCap,
    checkLaneRepeat,
    checkMissedWindows,
    checkQueueQuality,
    checkShapeCap,
    checkShapeRepeat,
    checkTitleLength,
} from "./rules";

const q = (n: number, shape: string, lane: string, title = `Title ${n}`): Idea =>
    ({ file: `${n}.md`, title, status: "queued", queue: n, shape, lane, framework: "unassigned", audience_fit: "unrated" }) as Idea;

describe("the rules themselves work", () => {
    it("catches a title shape repeated within two videos", () => {
        expect(checkShapeRepeat([q(1, "A", "Famous Faith"), q(2, "B", "Faith & Power"), q(3, "A", "Famous Faith")])).toHaveLength(1);
        expect(checkShapeRepeat([q(1, "A", "x"), q(2, "B", "y"), q(3, "C", "x"), q(4, "A", "y")])).toHaveLength(0);
    });
    it("catches the same lane twice in a row", () => {
        expect(checkLaneRepeat([q(1, "A", "Famous Faith"), q(2, "B", "Famous Faith")])).toHaveLength(1);
    });
    it("catches a title of 60+ characters", () => {
        expect(checkTitleLength([q(1, "A", "x", "x".repeat(60))])).toHaveLength(1);
        expect(checkTitleLength([q(1, "A", "x", "x".repeat(59))])).toHaveLength(0);
    });
    it("catches a shape used 4 times in 10", () => {
        const lanes = ["a", "b"];
        const shapes = ["A", "B", "A", "C", "A", "D", "A", "E", "F", "B"];
        expect(checkShapeCap(shapes.map((s, n) => q(n + 1, s, lanes[n % 2])))).toHaveLength(1);
    });
    it("lets a proven series repeat its title shape, but only within the series", () => {
        const s = (n: number, lane: string) => ({ ...q(n, "F", lane), series: "Science of Why" });
        expect(checkShapeRepeat([s(1, "a"), s(2, "b"), s(3, "a")])).toHaveLength(0);
        expect(checkShapeCap([1, 2, 3, 4, 5].map((n) => s(n, n % 2 ? "a" : "b")))).toHaveLength(0);
        expect(checkShapeRepeat([s(1, "a"), q(2, "F", "b")])).toHaveLength(1);
        // a series counts once toward the cap: 3 ordinary F titles + a series of F is 4 F's
        const mixed = [q(1, "F", "a"), s(2, "b"), q(3, "A", "a"), s(4, "b"), q(5, "F", "a"), q(6, "B", "b"), q(7, "F", "a")];
        expect(checkShapeCap(mixed)).toHaveLength(1);
    });
    it("catches a queued idea with no framework label", () => {
        expect(checkFrameworkLabel([q(1, "A", "x")])).toHaveLength(1);
        expect(checkFrameworkLabel([{ ...q(1, "A", "x"), framework: "The Fallen" }])).toHaveLength(0);
    });
    it("catches a queued idea with no audience-fit rating", () => {
        expect(checkAudienceFit([q(1, "A", "x")])).toHaveLength(1);
        expect(checkAudienceFit([{ ...q(1, "A", "x"), audience_fit: "low" }])).toHaveLength(0);
    });
    it("catches a queued idea with low fit or weak/unchecked proof", () => {
        const good = { ...q(1, "A", "x"), audience_fit: "medium", proof: "moderate" } as Idea;
        expect(checkQueueQuality([good])).toHaveLength(0);
        expect(checkQueueQuality([{ ...good, audience_fit: "low" } as Idea])).toHaveLength(1);
        expect(checkQueueQuality([{ ...good, proof: "weak" } as Idea])).toHaveLength(1);
        expect(checkQueueQuality([{ ...good, proof: "unchecked" } as Idea])).toHaveLength(1);
    });
    it("applies the 3-per-10 caps to a queue shorter than 10", () => {
        const lanes = ["P", "x", "P", "y", "P", "z", "P"];
        expect(checkLaneCap(lanes.map((l, n) => q(n + 1, "ABCDEFA"[n], l)))).toHaveLength(1);
        expect(checkLaneCap(lanes.slice(0, 6).map((l, n) => q(n + 1, "ABCDEF"[n], l)))).toHaveLength(0);
    });
    it("catches a missed date window", () => {
        expect(checkMissedWindows([{ ...q(1, "A", "x"), window_end: "2026-12-06" }], "2026-12-10")).toHaveLength(1);
    });
});

describe("Dan's actual idea bank follows the rules", () => {
    const ideas = loadIdeas();
    const queue = queueOf(ideas);

    it("every idea file has valid fields", () => expect(checkFields(ideas)).toEqual([]));
    it("no duplicate titles or queue numbers", () => expect(checkDuplicates(ideas)).toEqual([]));
    it("queued titles are under 60 characters", () => expect(checkTitleLength(queue)).toEqual([]));
    it("no title shape repeats within two videos", () => expect(checkShapeRepeat(queue)).toEqual([]));
    it("no lane twice in a row", () => expect(checkLaneRepeat(queue)).toEqual([]));
    it("no title shape more than 3 of any 10", () => expect(checkShapeCap(queue)).toEqual([]));
    it("no lane more than 3 of any 10", () => expect(checkLaneCap(queue)).toEqual([]));
    it("every queued idea has a framework label", () => expect(checkFrameworkLabel(queue)).toEqual([]));
    it("every queued idea has an audience-fit rating", () => expect(checkAudienceFit(queue)).toEqual([]));
    it("no queued idea has low fit or weak/unchecked proof", () => expect(checkQueueQuality(queue)).toEqual([]));
    // Today's date in Dan's time zone. Only queued ideas fail the gate; backlog ones are flagged in STATUS.md.
    const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Detroit" });
    it("no queued idea has missed its date window", () => expect(checkMissedWindows(queue, today)).toEqual([]));
});
