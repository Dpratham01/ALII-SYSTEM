// backend/core/ResourceOptimizer.ts
export class ResourceOptimizer {
    private maxContextTokens: number;
    private historyCache: Map<string, string>; // Caches repeated computations

    constructor(maxContextTokens: number = 2000) {
        this.maxContextTokens = maxContextTokens;
        this.historyCache = new Map();
    }

    // Summarize history to fit into maxContextTokens
    summarizeHistory(history: string[]): string {
        const combined = history.join("\n");
        // If too long, trim or summarize (simple example)
        if (combined.length > this.maxContextTokens * 4) { // approx 4 chars per token
            return this.simpleSummarize(combined);
        }
        return combined;
    }

    private simpleSummarize(text: string): string {
        // Basic summarization: keep first & last 500 chars
        const start = text.slice(0, 500);
        const end = text.slice(-500);
        return `${start}\n...\n${end}`;
    }

    // Debounce helper for Copilot or AI functions
    debounce(func: (...args: any[]) => void, delay: number = 2500) {
        let timer: NodeJS.Timeout;
        return (...args: any[]) => {
            clearTimeout(timer);
            timer = setTimeout(() => func(...args), delay);
        };
    }

    // Cache repeated computations
    getFromCache(key: string, computeFn: () => string) {
        if (this.historyCache.has(key)) {
            return this.historyCache.get(key)!;
        }
        const result = computeFn();
        this.historyCache.set(key, result);
        return result;
    }

    // Clear cache (e.g., after each session)
    clearCache() {
        this.historyCache.clear();
    }
}
