import { Answer } from "../models/sessionModel";

interface CopilotFeedback {
    missingKeywords: string[];
    starScore: number;
    technicalDepth: number;
    clarityScore: number;
    suggestions: string[];
}

export class CopilotEngine {
    private keywordsDB: string[];

    constructor(keywordsDB?: string[]) {
        // Optional: predefined keywords for each domain
        this.keywordsDB = keywordsDB || ["scalability", "algorithm", "performance", "teamwork", "adaptability"];
    }

    // Main real-time analysis function
    analyzeAnswer(answer: Answer): CopilotFeedback {
        const text = answer.text.toLowerCase();

        // 1️⃣ Detect missing keywords
        const missingKeywords = this.keywordsDB.filter((kw) => !text.includes(kw.toLowerCase()));

        // 2️⃣ Evaluate STAR structure (simplified)
        const starScore = this.evaluateSTAR(answer.text);

        // 3️⃣ Evaluate technical depth (simple heuristic)
        const technicalDepth = this.evaluateDepth(answer.text);

        // 4️⃣ Communication clarity (length + structure)
        const clarityScore = this.evaluateClarity(answer.text);

        // 5️⃣ Generate non-intrusive suggestions
        const suggestions: string[] = [];
        if (missingKeywords.length > 0) suggestions.push(`Consider including keywords: ${missingKeywords.join(", ")}`);
        if (starScore < 70) suggestions.push("Add more structure to your answer (Situation, Task, Action, Result)");
        if (technicalDepth < 60) suggestions.push("Add more technical depth to support your points");
        if (clarityScore < 70) suggestions.push("Improve clarity and sentence structure");

        return { missingKeywords, starScore, technicalDepth, clarityScore, suggestions };
    }

    private evaluateSTAR(text: string): number {
        // Basic heuristic: check for S/T/A/R words or patterns
        let score = 50;
        if (text.match(/situation/i)) score += 10;
        if (text.match(/task/i)) score += 10;
        if (text.match(/action/i)) score += 10;
        if (text.match(/result/i)) score += 10;
        return Math.min(score, 100);
    }

    private evaluateDepth(text: string): number {
        // Simple heuristic based on technical keywords
        const keywords = ["algorithm", "design", "optimize", "scalability", "performance"];
        let count = keywords.filter((k) => text.toLowerCase().includes(k)).length;
        return Math.min((count / keywords.length) * 100, 100);
    }

    private evaluateClarity(text: string): number {
        // Heuristic: sentence count vs length
        const sentences = text.split(/[.?!]/).filter((s) => s.trim().length > 0);
        if (sentences.length === 0) return 0;
        const avgLength = text.length / sentences.length;
        if (avgLength < 20) return 80;
        if (avgLength < 50) return 70;
        return 60;
    }

    // Stream token-by-token for
