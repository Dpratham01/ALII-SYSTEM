import { OpenAI } from "openai"; // or your local LLM interface

interface ModelOutputs {
    question?: string;
    expectedConcepts?: string[];
    evaluation?: {
        score: number;
        missingKeywords: string[];
        starScore: number;
        depthScore: number;
    };
    summary?: string;
}

export class MultiModelOrchestrator {
    private client: OpenAI;

    constructor(client: OpenAI) {
        this.client = client;
    }

    /**
     * Orchestrate all models in parallel
     * @param candidateAnswer - current user answer
     * @param context - previous questions & user info
     */
    async runAllModels(candidateAnswer: string, context: any): Promise<ModelOutputs> {
        // Kick off all async model calls
        const questionPromise = this.generateNextQuestion(context);
        const conceptPromise = this.extractExpectedConcepts(context);
        const evaluationPromise = this.evaluateAnswer(candidateAnswer, context);
        const summaryPromise = this.generateSummary(candidateAnswer, context);

        // Wait for all to complete in parallel
        const [question, expectedConcepts, evaluation, summary] = await Promise.all([
            questionPromise,
            conceptPromise,
            evaluationPromise,
            summaryPromise,
        ]);

        return { question, expectedConcepts, evaluation, summary };
    }

    private async generateNextQuestion(context: any): Promise<string> {
        // Call AI model for question generation
        const prompt = `Generate a relevant interview question based on: ${JSON.stringify(context)}`;
        const response = await this.client.chat.completions.create({
            model: "gpt-5.2",
            messages: [{ role: "user", content: prompt }],
        });
        return response.choices[0].message?.content ?? "Next question TBD";
    }

    private async extractExpectedConcepts(context: any): Promise<string[]> {
        const prompt = `List key concepts expected for this context: ${JSON.stringify(context)}`;
        const response = await this.client.chat.completions.create({
            model: "gpt-5.2",
            messages: [{ role: "user", content: prompt }],
        });
        return response.choices[0].message?.content.split(",") ?? [];
    }

    private async evaluateAnswer(answer: string, context: any): Promise<ModelOutputs["evaluation"]> {
        const prompt = `Evaluate this answer for STAR structure, keywords, depth: ${answer}. Context: ${JSON.stringify(context)}`;
        const response = await this.client.chat.completions.create({
            model: "gpt-5.2",
            messages: [{ role: "user", content: prompt }],
        });
        // Example: parse JSON output
        try {
            return JSON.parse(response.choices[0].message?.content ?? "{}");
        } catch {
            return { score: 0, missingKeywords: [], starScore: 0, depthScore: 0 };
        }
    }

    private async generateSummary(answer: string, context: any): Promise<string> {
        const prompt = `Provide a short summary and hints for improvement: ${answer}`;
        const response = await this.client.chat.completions.create({
            model: "gpt-5.2",
            messages: [{ role: "user", content: prompt }],
        });
        return response.choices[0].message?.content ?? "";
    }
}
