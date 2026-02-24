// backend/tests/InterviewSimulationEngine.test.ts
import { InterviewSimulationEngine } from "../core/InterviewSimulationEngine";

describe("InterviewSimulationEngine", () => {
    const engine = new InterviewSimulationEngine();

    it("should generate question for given role", () => {
        const q = engine.generateQuestion("Backend Engineer");
        expect(typeof q).toBe("string");
        expect(q.length).toBeGreaterThan(0);
    });

    it("should follow-up if answer is vague", () => {
        const followUp = engine.generateFollowUp("I did some coding.");
        expect(followUp).toContain("Can you explain");
    });
});
