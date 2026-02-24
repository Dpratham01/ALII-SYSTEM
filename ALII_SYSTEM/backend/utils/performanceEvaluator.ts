import { Answer } from "../models/sessionModel";

export function evaluatePerformance(answers: Answer[]) {
    // Simplified scoring: average of STAR/depth scores
    if (answers.length === 0) return 0;
    let total = 0;
    answers.forEach((a) => {
        total += a.score || 50; // default 50 if no score
    });
    return Math.round(total / answers.length);
}
