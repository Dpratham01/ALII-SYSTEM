import { InterviewOrchestrator } from "../core/InterviewOrchestrator";

describe("InterviewOrchestrator", () => {
    let orchestrator: InterviewOrchestrator;

    beforeEach(() => {
        orchestrator = new InterviewOrchestrator();
    });

    it("should initialize interview state correctly", () => {
        expect(orchestrator.currentQuestion).toBeNull();
        expect(orchestrator.answerHistory).toEqual([]);
        expect(orchestrator.currentRound).toBe(1);
    });

    it("should record answers", () => {
        orchestrator.recordAnswer("Sample answer");
        expect(orchestrator.answerHistory.length).toBe(1);
        expect(orchestrator.answerHistory[0]).toBe("Sample answer");
    });
});
