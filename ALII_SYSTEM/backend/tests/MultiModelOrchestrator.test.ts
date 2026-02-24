// backend/tests/MultiModelOrchestrator.test.ts
import { MultiModelOrchestrator } from "../core/MultiModelOrchestrator";

describe("MultiModelOrchestrator", () => {
    const fakeClient: any = {
        chat: {
            completions: {
                create: jest.fn(async ({ messages }: any) => {
                    const prompt = messages[0].content;
                    if (prompt.includes("Generate a question")) return { choices: [{ message: { content: "Explain OOP principles." } }] };
                    if (prompt.includes("Evaluate this answer")) return { choices: [{ message: { content: JSON.stringify({ score: 9, missingKeywords: [], starScore: 8 }) } }] };
                    return { choices: [{ message: { content: "" } }] };
                })
            }
        }
    };

    const orchestrator = new MultiModelOrchestrator(fakeClient as unknown as any);

    it("runs all models and returns structured outputs", async () => {
        const outputs = await orchestrator.runAllModels("Answer text", { role: "Software Engineer" });
        expect(outputs.question).toBe("Explain OOP principles.");
        expect(outputs.evaluation?.score).toBe(9);
        expect(outputs.summary).toBeDefined();
    });
});
