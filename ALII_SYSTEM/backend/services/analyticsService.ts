import { MemoryManager } from "../core/MemoryManager";
import fs from "fs";
import { SessionRecord } from "../core/MemoryManager";

export interface AnalyticsReport {
    keywordCoverage: number;  // average %
    starCompliance: number;    // average %
    depthScore: number;        // average %
    clarityScore: number;      // average %
    improvementPlan: string[]; // 30-day suggested exercises
}

export class AnalyticsService {
    private memoryManager: MemoryManager;

    constructor(memoryManager: MemoryManager) {
        this.memoryManager = memoryManager;
    }

    // Generate analytics for a user
    async generateUserAnalytics(userId: string): Promise<AnalyticsReport> {
        const sessions: SessionRecord[] = await this.memoryManager.getUserSessions(userId);
        if (sessions.length === 0) {
            return {
                keywordCoverage: 0,
                starCompliance: 0,
                depthScore: 0,
                clarityScore: 0,
                improvementPlan: []
            };
        }

        const metrics = sessions.flatMap(s => s.performanceMetrics);

        const keywordCoverage = metrics.reduce((sum, m) => sum + m.keywordCoverage, 0) / metrics.length;
        const starCompliance = metrics.reduce((sum, m) => sum + m.starScore, 0) / metrics.length;
        const depthScore = metrics.reduce((sum, m) => sum + m.depthScore, 0) / metrics.length;
        const clarityScore = metrics.reduce((sum, m) => sum + m.clarityScore, 0) / metrics.length;

        // Generate improvement plan (simplified)
        const improvementPlan: string[] = [];
        if (starCompliance < 80) improvementPlan.push("Focus on STAR structure: clearly outline Situation, Task, Action, Result.");
        if (keywordCoverage < 70) improvementPlan.push("Include relevant technical keywords in answers.");
        if (depthScore < 75) improvementPlan.push("Provide deeper explanations or examples in technical answers.");
        if (clarityScore < 80) improvementPlan.push("Practice clear and confident communication.");

        return { keywordCoverage, starCompliance, depthScore, clarityScore, improvementPlan };
    }

    // Export report as JSON / CSV
    async exportReport(userId: string, filePath: string) {
        const analytics = await this.generateUserAnalytics(userId);

        const csvContent = `Metric,Value\n` +
            `Keyword Coverage,${analytics.keywordCoverage}\n` +
            `STAR Compliance,${analytics.starCompliance}\n` +
            `Depth Score,${analytics.depthScore}\n` +
            `Clarity Score,${analytics.clarityScore}\n` +
            `Improvement Plan,"${analytics.improvementPlan.join("; ")}"\n`;

        fs.writeFileSync(filePath, csvContent);
    }
}
