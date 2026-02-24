import { Question } from "../models/sessionModel";

export class AIInterviewService {
    constructor() {}

    async generateQuestion(
        persona: string,
        difficulty: number,
        round: number,
        previousAnswers: string[]
    ): Promise<Question> {
        // Placeholder logic, can call GPT/LLM API
        return {
            id: `q-${Date.now()}`,
            text: `Sample question for round ${round}, difficulty ${difficulty}`,
            type: "technical",
            difficulty: difficulty,
        };
    }

    async escalateDifficulty(currentDifficulty: number, performanceScore: number) {
        // Increase difficulty based on performance
        if (performanceScore > 80 && currentDifficulty < 5) return currentDifficulty + 1;
        if (performanceScore < 50 && currentDifficulty > 1) return currentDifficulty - 1;
        return currentDifficulty;
    }
}
