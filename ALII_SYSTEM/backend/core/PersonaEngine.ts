// backend/core/PersonaEngine.ts

export type PersonaType = 'FAANG' | 'Startup' | 'Friendly';

export interface PersonaProfile {
    name: string;
    tone: string;                 // e.g., strict, fast-paced, calm
    followUpStyle: string;        // e.g., probing, rapid-fire, supportive
    difficultyBias: number;       // 0-1, higher → harder questions
    stressTriggerFactor: number;  // 0-1, higher → more interruptions
}

export class PersonaEngine {
    private personas: Record<PersonaType, PersonaProfile>;

    constructor() {
        this.personas = {
            FAANG: {
                name: 'FAANG Senior Engineer',
                tone: 'strict',
                followUpStyle: 'deep probing',
                difficultyBias: 0.9,
                stressTriggerFactor: 0.7,
            },
            Startup: {
                name: 'Startup CTO',
                tone: 'fast-paced',
                followUpStyle: 'rapid-fire',
                difficultyBias: 0.8,
                stressTriggerFactor: 0.9,
            },
            Friendly: {
                name: 'Friendly Mid-level Mentor',
                tone: 'calm',
                followUpStyle: 'supportive',
                difficultyBias: 0.6,
                stressTriggerFactor: 0.4,
            },
        };
    }

    // Get persona by type
    getPersona(type: PersonaType): PersonaProfile {
        return this.personas[type];
    }

    // Adjust question parameters based on persona
    adjustQuestion(baseDifficulty: number, persona: PersonaProfile): number {
        const adjusted = baseDifficulty * persona.difficultyBias;
        return Math.min(Math.max(adjusted, 0), 1); // clamp 0-1
    }

    // Determine follow-up aggressiveness
    getFollowUpStyle(persona: PersonaProfile): string {
        return persona.followUpStyle;
    }

    // Determine stress trigger probability
    getStressProbability(persona: PersonaProfile): number {
        return persona.stressTriggerFactor;
    }
}
