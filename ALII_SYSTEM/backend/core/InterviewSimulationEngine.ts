import { Question, Answer, InterviewDomain, InterviewPersona, FollowUp } from "../models/sessionModel";
import { AIInterviewService } from "../services/aiInterviewService";
// backend/core/InterviewSimulationEngine.ts
import { CognitiveStressEngine } from "./CognitiveStressEngine";

export class InterviewSimulationEngine {
    private stressEngine: CognitiveStressEngine;

    constructor() {
        this.stressEngine = new CognitiveStressEngine();

        // Subscribe to stress updates (optional: update UI)
        this.stressEngine.on("stressUpdated", (level) => {
            console.log("Current stress level:", level);
        });
    }

    // Example function to pick next question
    getNextQuestion() {
        // Normal question selection logic
        let question = this.selectQuestion();

        // Apply cognitive stress modifiers
        const mods = this.stressEngine.getStressModifiers();
        if (this.stressEngine.shouldTriggerEvent("interruption")) {
            question = `[Interrupting] ${question}`;
        }
        if (this.stressEngine.shouldTriggerEvent("rapidFire")) {
            question = `[Rapid-fire] ${question}`;
        }

        // Optionally reduce time limit based on stress
        const timeLimit = Math.max(30, 60 / mods.timePressureFactor);

        return { question, timeLimit };
    }

    private selectQuestion(): string {
        // Placeholder: real implementation would fetch adaptive question
        return "Explain polymorphism in object-oriented programming.";
    }
}

export class InterviewSimulationEngine {
    private interviewService: AIInterviewService;
    private persona: InterviewPersona;

    constructor(persona: InterviewPersona) {
        this.interviewService = new AIInterviewService();
        this.persona = persona;
    }

    // Generate a new question based on domain, difficulty, round, and previous answers
    async generateQuestion(
        domain: InterviewDomain,
        difficulty: number,
        round: number,
        previousAnswers: Answer[]
    ): Promise<Question> {
        const question = await this.interviewService.generateQuestion(
            this.persona.name,
            difficulty,
            round,
            previousAnswers.map((a) => a.text)
        );

        // Add domain info
        question.type = domain;

        return question;
    }

    // Determine next domain dynamically (technical/behavioral/system design)
    determineNextDomain(previousAnswers: Answer[]): InterviewDomain {
        // Example logic: rotate domains
        const order: InterviewDomain[] = ["technical", "behavioral", "system_design"];
        const lastDomain = previousAnswers.length ? previousAnswers[previousAnswers.length - 1].questionId : "";
        const nextIndex = previousAnswers.length % order.length;
        return order[nextIndex];
    }

    // Generate follow-up questions for vague answers
    generateFollowUp(answer: Answer): FollowUp | null {
        if (!answer.text || answer.text.length < 20) {
            return {
                questionId: answer.questionId,
                text: "Can you elaborate more on your approach and reasoning?",
                reason: "vague answer",
            };
        }
        return null;
    }

    // Simulate persona-based behavior
    personaFeedback(answer: Answer): string {
        if (this.persona.style === "strict") {
            return "Your answer is incomplete, provide more technical depth.";
        } else if (this.persona.style === "friendly") {
            return "Good start! Can you add a bit more detail?";
        } else {
            return "Consider adding structured examples to strengthen your answer.";
        }
    }

    // Generate coding / system design prompts
    generateCodingPrompt(level: number): Question {
        return {
            id: `coding-${Date.now()}`,
            text: `Solve a coding problem at difficulty ${level}: Implement a function to reverse a linked list.`,
            type: "technical",
            difficulty: level,
        };
    }

    generateSystemDesignPrompt(level: number): Question {
        return {
            id: `sd-${Date.now()}`,
            text: `Design a scalable URL shortening service with read/write heavy load. Difficulty: ${level}`,
            type: "system_design",
            difficulty: level,
        };
    }
}
