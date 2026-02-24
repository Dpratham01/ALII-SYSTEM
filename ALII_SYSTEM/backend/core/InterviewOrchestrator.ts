import { InterviewState, Question, Answer } from "../models/sessionModel";
import { AIInterviewService } from "../services/aiInterviewService";
import { AICopilotService } from "../services/aiCopilotService";
import { evaluatePerformance } from "../utils/performanceEvaluator";

// backend/core/InterviewOrchestrator.ts
import { ResourceOptimizer } from "./ResourceOptimizer";
// backend/core/InterviewOrchestrator.ts
import { PersonaEngine, PersonaType } from './PersonaEngine';
// backend/core/InterviewOrchestrator.ts
import { FailureRecovery } from './FailureRecovery';
import { callAIModel } from '../services/aiService';
// backend/core/InterviewOrchestrator.ts
import { InterviewSimulationEngine } from './InterviewSimulationEngine';
import { CopilotEngine } from './CopilotEngine';
import { AdaptiveEngine } from './AdaptiveEngine';
import { MemoryManager } from './MemoryManager';
import { FailureRecovery } from './FailureRecovery';
import { PersonaEngine } from './PersonaEngine';

export class InterviewOrchestrator {
    private interviewEngine = new InterviewSimulationEngine();
    private copilotEngine = new CopilotEngine();
    private adaptiveEngine = new AdaptiveEngine();
    private memoryManager = new MemoryManager();
    private failureRecovery = new FailureRecovery();
    private personaEngine = new PersonaEngine();

    // Full session state
    private sessionData: any = {
        answers: [],
        currentQuestion: null,
        difficulty: 1,
        persona: null,
    };

    constructor() {
        this.sessionData.persona = this.personaEngine.selectPersona('Friendly Mid-level');
    }

    async startSession(userProfile: any) {
        this.sessionData.userProfile = userProfile;
        console.log("Session started with persona:", this.sessionData.persona.name);
        await this.askNextQuestion();
    }

    async askNextQuestion() {
        try {
            // Generate question
            const question = await this.interviewEngine.generateQuestion(
                this.sessionData.userProfile,
                this.sessionData.answers,
                this.sessionData.difficulty
            );

            this.sessionData.currentQuestion = question;

            // Display in UI via IPC (Electron Renderer)
            window.electron.ipcRenderer.send('new-question', question);
        } catch (err) {
            console.error("Error generating question:", err);
            const fallback = this.failureRecovery.getFallbackMessage();
            window.electron.ipcRenderer.send('new-question', fallback);
        }
    }

    async submitAnswer(answer: string) {
        this.sessionData.answers.push({ question: this.sessionData.currentQuestion, answer });

        // Copilot analysis
        const hints = await this.copilotEngine.analyzeAnswer(answer);
        window.electron.ipcRenderer.send('copilot-hints', hints);

        // Adaptive difficulty
        this.sessionData.difficulty = this.adaptiveEngine.updateDifficulty(answer);

        // Store session memory
        await this.memoryManager.saveSession(this.sessionData);

        // Ask next question
        await this.askNextQuestion();
    }
}

export class InterviewOrchestrator {
    private failureRecovery: FailureRecovery;

    constructor() {
        this.failureRecovery = new FailureRecovery();
    }

    async processAnswerWithRecovery(answer: string) {
        try {
            // Retry AI call if it fails
            const aiResponse = await this.failureRecovery.retry(() => callAIModel(answer));
            console.log("AI Response:", aiResponse);
            return aiResponse;
        } catch (err) {
            // Return fallback message for UI
            return this.failureRecovery.getFallbackMessage();
        }
    }

    async resumeAfterCrash(sessionData: any) {
        await this.failureRecovery.recoverSession(sessionData, async () => {
            // Example: re-initialize AI context
            console.log("Re-initializing AI session with previous context...");
        });
    }
}

export class InterviewOrchestrator {
    private personaEngine: PersonaEngine;
    private currentPersona: PersonaType;

    constructor(selectedPersona: PersonaType = 'Friendly') {
        this.personaEngine = new PersonaEngine();
        this.currentPersona = selectedPersona;
    }

    getNextQuestion(baseDifficulty: number) {
        const persona = this.personaEngine.getPersona(this.currentPersona);

        // Adjust difficulty based on persona
        const difficulty = this.personaEngine.adjustQuestion(baseDifficulty, persona);

        // Decide follow-up style
        const followUpStyle = this.personaEngine.getFollowUpStyle(persona);

        // Stress trigger chance
        const stressChance = this.personaEngine.getStressProbability(persona);

        return {
            difficulty,
            followUpStyle,
            stressChance,
            personaTone: persona.tone
        };
    }
}

export class InterviewOrchestrator {
    private optimizer: ResourceOptimizer;
    private answerHistory: string[];

    constructor() {
        this.optimizer = new ResourceOptimizer();
        this.answerHistory = [];
    }

    async processAnswer(answer: string) {
        this.answerHistory.push(answer);

        // Summarize history for AI API call
        const context = this.optimizer.summarizeHistory(this.answerHistory);

        // Example of debounced Copilot call
        const debouncedAnalysis = this.optimizer.debounce(async () => {
            await this.callCopilotAPI(context);
        });
        debouncedAnalysis();
    }

    private async callCopilotAPI(context: string) {
        // AI API call placeholder
        console.log("Calling AI with context length:", context.length);
    }
}

export class InterviewOrchestrator {
    private state: InterviewState;
    private interviewService: AIInterviewService;
    private copilotService: AICopilotService;

    constructor(sessionId: string, persona: string) {
        this.state = {
            answerHistory: [],
            round: 1,
            difficulty: 1,
            persona: persona,
            sessionId: sessionId,
        };
        this.interviewService = new AIInterviewService();
        this.copilotService = new AICopilotService();
    }

    async nextQuestion(): Promise<Question> {
        const question = await this.interviewService.generateQuestion(
            this.state.persona,
            this.state.difficulty,
            this.state.round,
            this.state.answerHistory.map((a) => a.text)
        );
        this.state.currentQuestion = question;
        return question;
    }

    submitAnswer(answerText: string) {
        if (!this.state.currentQuestion) throw new Error("No active question");
        const answer: Answer = {
            questionId: this.state.currentQuestion.id,
            text: answerText,
            timestamp: new Date().toISOString(),
        };
        // AI Copilot evaluation
        const copilotFeedback = this.copilotService.analyzeAnswer(answer);
        answer.score = Math.round((copilotFeedback.starScore + copilotFeedback.depthScore) / 2);

        this.state.answerHistory.push(answer);

        // Adaptive difficulty
        const performance = evaluatePerformance(this.state.answerHistory);
        this.state.difficulty = this.interviewService.escalateDifficulty(this.state.difficulty, performance);

        return { answer, copilotFeedback };
    }

    getState() {
        return this.state;
    }
}
