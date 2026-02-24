// backend/core/FailureRecovery.ts

export class FailureRecovery {
    private maxRetries: number;

    constructor(maxRetries: number = 3) {
        this.maxRetries = maxRetries;
    }

    /**
     * Retry a function up to maxRetries with optional delay
     */
    async retry<T>(fn: () => Promise<T>, delay: number = 1000): Promise<T> {
        let attempt = 0;
        while (attempt < this.maxRetries) {
            try {
                return await fn();
            } catch (err) {
                attempt++;
                console.warn(`Attempt ${attempt} failed. Error:`, err);
                if (attempt >= this.maxRetries) {
                    console.error("Max retries reached. Returning fallback.");
                    throw err; // Or handle fallback gracefully
                }
                await this.sleep(delay);
            }
        }
        throw new Error("Unexpected failure in retry logic.");
    }

    /**
     * Simple sleep helper
     */
    private sleep(ms: number) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Provide fallback message if AI fails
     */
    getFallbackMessage(): string {
        return "Sorry, the AI is temporarily unavailable. Please continue answering, and the system will resume shortly.";
    }

    /**
     * Handle mid-session crash recovery
     */
    async recoverSession(sessionData: any, resumeFn: () => Promise<void>) {
        try {
            console.log("Attempting to resume session...");
            await resumeFn();
            console.log("Session resumed successfully.");
        } catch (err) {
            console.error("Session could not be resumed. Saving state locally.", err);
            // Save session snapshot locally
            localStorage.setItem("lastSessionBackup", JSON.stringify(sessionData));
        }
    }
}
