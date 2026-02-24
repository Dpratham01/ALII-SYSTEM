import { Answer } from "../models/sessionModel";

export interface PerformanceMetrics {
    starScore: number;       // STAR structure evaluation (0-100)
    keywordCoverage: number; // % of relevant keywords used (0-100)
    depthScore: number;      // Technical depth (0-100)
    clarityScore: number;    // Communication clarity (0-100)
    responseTime: number;    // Time taken to answer (seconds)
}

export interface DifficultyAdjustments {
    nextQuestionDifficulty: number; // 1-10 scale
    followUpAggressiveness: number; // 1-5 scale
    timePressure: number;           // seconds allowed
    cognitiveStress: boolean;       // trigger rapid-fire or interruptions
}

export class AdaptiveEngine {
    private baseDifficulty: number;
    private maxDifficulty: number;

    constructor(baseDifficulty = 3, maxDifficulty = 10) {
        this.baseDifficulty = baseDifficulty;
        this.maxDifficulty = maxDifficulty;
    }

    // Calculate next difficulty based on performance
    calculateNextDifficulty(metrics: PerformanceMetrics): DifficultyAdjustments {
        let difficulty = this.baseDifficulty;

        // Increase difficulty if performance is high
        const averageScore = (metrics.starScore + metrics.keywordCoverage + metrics.depthScore + metrics.clarityScore) / 4;

        if (averageScore > 85 && metrics.responseTime < 30) {
            difficulty += 2;
        } else if (averageScore > 70) {
            difficulty += 1;
        } else if (averageScore < 50) {
            difficulty = Math.max(difficulty - 1, 1);
        }

        difficulty = Math.min(difficulty, this.maxDifficulty);

        // Determine follow-up aggressiveness
        let followUpAggressiveness = 1;
        if (metrics.starScore < 60 || metrics.depthScore < 60) {
            followUpAggressiveness = 4;
        } else if (metrics.starScore < 70) {
            followUpAggressiveness = 3;
        }

        // Time pressure: reduce allowed time for fast performers
        let timePressure = 60; // default seconds
        if (metrics.responseTime < 20) timePressure = 45;
        else if (metrics.responseTime < 10) timePressure = 30;

        // Cognitive stress trigger: rapid-fire for strong candidates
        const cognitiveStress = averageScore > 80 && metrics.responseTime < 25;

        return {
            nextQuestionDifficulty: difficulty,
            followUpAggressiveness,
            timePressure,
            cognitiveStress,
        };
    }

    // Optional: update baseDifficulty dynamically based on overall session
    updateBaseDifficulty(currentDifficulty: number) {
        this.baseDifficulty = currentDifficulty;
    }
}
