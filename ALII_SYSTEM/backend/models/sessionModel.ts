export interface Question {
    id: string;
    text: string;
    type: "technical" | "behavioral" | "system_design" | "coding";
    difficulty: number; // 1-5
}

export interface Answer {
    questionId: string;
    text: string;
    timestamp: string;
    score?: number;
}

export interface InterviewState {
    currentQuestion?: Question;
    answerHistory: Answer[];
    round: number;
    difficulty: number; // 1-5
    persona: string; // e.g., FAANG engineer
    sessionId: string;
}

export type InterviewDomain = "technical" | "behavioral" | "system_design" | "domain_specific";

export interface FollowUp {
    questionId: string;
    text: string;
    reason: string; // e.g., "vague answer" or "missing depth"
}

export interface InterviewPersona {
    name: string; // "FAANG Senior Engineer"
    style: "strict" | "friendly" | "mentoring";
    domainBias: InterviewDomain[]; // which domains they prefer
}
