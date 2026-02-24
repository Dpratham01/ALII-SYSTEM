// backend/core/CognitiveStressEngine.ts
import { EventEmitter } from "events";

export class CognitiveStressEngine extends EventEmitter {
    private stressLevel: number = 0;  // 0 = none, 10 = max
    private maxStress: number = 10;

    constructor() {
        super();
    }

    // Increase stress gradually based on performance metrics
    increaseStress(amount: number = 1) {
        this.stressLevel = Math.min(this.stressLevel + amount, this.maxStress);
        this.emit("stressUpdated", this.stressLevel);
    }

    // Decrease stress after easy questions or breaks
    decreaseStress(amount: number = 1) {
        this.stressLevel = Math.max(this.stressLevel - amount, 0);
        this.emit("stressUpdated", this.stressLevel);
    }

    // Get current stress modifiers
    getStressModifiers() {
        return {
            interruptionProbability: 0.1 * this.stressLevel,  // 10% per stress point
            rapidFireProbability: 0.05 * this.stressLevel,
            timePressureFactor: 1 + this.stressLevel * 0.05,  // reduce time available
        };
    }

    // Randomly determine if a cognitive stress event should occur
    shouldTriggerEvent(eventType: "interruption" | "rapidFire") {
        const mods = this.getStressModifiers();
        const rand = Math.random();
        if (eventType === "interruption") return rand < mods.interruptionProbability;
        if (eventType === "rapidFire") return rand < mods.rapidFireProbability;
        return false;
    }
}
