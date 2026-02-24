// backend/tests/CopilotEngine.test.ts
import { CopilotEngine } from "../core/CopilotEngine";

describe("CopilotEngine", () => {
    const engine = new CopilotEngine();

    it("detects missing keywords", () => {
        const answer = "Implemented a loop";
        const keywords = ["array", "algorithm"];
        const result = engine.checkKeywords(answer, keywords);
        expect(result.missing).toContain("array");
    });

    it("evaluates STAR structure", () => {
        const answer = { situation: "Outage", task: "Fix", action: "Restart", result: "Back online" };
        const score = engine.evaluateSTAR(answer);
        expect(score).toBeGreaterThan(5);
    });
});
