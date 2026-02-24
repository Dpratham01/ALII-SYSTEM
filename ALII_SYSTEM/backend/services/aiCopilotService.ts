import { Answer } from "../models/sessionModel";

export class AICopilotService {
    constructor() {}

    analyzeAnswer(answer: Answer) {
        // Detect missing keywords, STAR structure, technical depth
        // Placeholder logic
        return {
            keywordsMissing: ["adaptability", "teamwork"],
            starScore: 70,
            depthScore: 60,
            suggestions: ["Focus on situation and result", "Add technical depth"],
        };
    }
}
