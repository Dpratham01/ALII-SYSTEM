import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
import crypto from "crypto";
import { PerformanceMetrics } from "./AdaptiveEngine";
// backend/core/MemoryManager.ts
import { encryptData, decryptData } from "../utils/encryption";
import { Database } from "../database/db";

export class MemoryManager {
    private db: Database;

    constructor() {
        this.db = new Database();
    }

    saveSession(session: any) {
        const encrypted = encryptData(JSON.stringify(session));
        this.db.insert("sessions", { data: encrypted });
    }

    getAllSessions(): any[] {
        const rows = this.db.getAll("sessions");
        return rows.map((row: any) => JSON.parse(decryptData(row.data)));
    }

    deleteRawVoiceData(sessionId: string) {
        this.db.delete("voiceData", { sessionId });
    }
}

export interface SessionRecord {
    sessionId: string;
    timestamp: number;
    userId: string;
    answers: string[];
    performanceMetrics: PerformanceMetrics[];
    keywordsUsed: string[];
    voiceDataEncrypted?: string; // optional encrypted voice transcript
}

export class MemoryManager {
    private db!: Database<sqlite3.Database, sqlite3.Statement>;
    private encryptionKey: string;

    constructor(encryptionKey: string) {
        this.encryptionKey = encryptionKey;
    }

    // Initialize database
    async init(dbPath: string = "./data/performance.db") {
        this.db = await open({
            filename: dbPath,
            driver: sqlite3.Database
        });

        await this.db.run(`
            CREATE TABLE IF NOT EXISTS sessions (
                sessionId TEXT PRIMARY KEY,
                timestamp INTEGER,
                userId TEXT,
                answers TEXT,
                metrics TEXT,
                keywords TEXT,
                voiceDataEncrypted TEXT
            )
        `);
    }

    // Encrypt sensitive data
    private encrypt(data: string) {
        const cipher = crypto.createCipher("aes-256-cbc", this.encryptionKey);
        let encrypted = cipher.update(data, "utf8", "hex");
        encrypted += cipher.final("hex");
        return encrypted;
    }

    // Decrypt sensitive data
    private decrypt(data: string) {
        const decipher = crypto.createDecipher("aes-256-cbc", this.encryptionKey);
        let decrypted = decipher.update(data, "hex", "utf8");
        decrypted += decipher.final("utf8");
        return decrypted;
    }

    // Save session
    async saveSession(record: SessionRecord) {
        const encryptedVoice = record.voiceDataEncrypted
            ? this.encrypt(record.voiceDataEncrypted)
            : null;

        await this.db.run(
            `INSERT INTO sessions(sessionId, timestamp, userId, answers, metrics, keywords, voiceDataEncrypted)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            record.sessionId,
            record.timestamp,
            record.userId,
            JSON.stringify(record.answers),
            JSON.stringify(record.performanceMetrics),
            JSON.stringify(record.keywordsUsed),
            encryptedVoice
        );
    }

    // Retrieve all sessions for a user
    async getUserSessions(userId: string): Promise<SessionRecord[]> {
        const rows = await this.db.all(
            `SELECT * FROM sessions WHERE userId = ? ORDER BY timestamp DESC`,
            userId
        );

        return rows.map((row: any) => ({
            sessionId: row.sessionId,
            timestamp: row.timestamp,
            userId: row.userId,
            answers: JSON.parse(row.answers),
            performanceMetrics: JSON.parse(row.metrics),
            keywordsUsed: JSON.parse(row.keywords),
            voiceDataEncrypted: row.voiceDataEncrypted
                ? this.decrypt(row.voiceDataEncrypted)
                : undefined
        }));
    }

    // Summarize trends for analytics/adaptive difficulty
    async getPerformanceTrends(userId: string) {
        const sessions = await this.getUserSessions(userId);

        if (sessions.length === 0) return null;

        const aggregatedMetrics = sessions.flatMap((s) => s.performanceMetrics);

        const trends = {
            avgStarScore:
                aggregatedMetrics.reduce((sum, m) => sum + m.starScore, 0) /
                aggregatedMetrics.length,
            avgKeywordCoverage:
                aggregatedMetrics.reduce((sum, m) => sum + m.keywordCoverage, 0) /
                aggregatedMetrics.length,
            avgDepthScore:
                aggregatedMetrics.reduce((sum, m) => sum + m.depthScore, 0) /
                aggregatedMetrics.length,
            avgClarityScore:
                aggregatedMetrics.reduce((sum, m) => sum + m.clarityScore, 0) /
                aggregatedMetrics.length,
        };

        return trends;
    }
}
