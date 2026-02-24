// backend/tests/MemoryManager.test.ts
import { MemoryManager } from "../core/MemoryManager";

describe("MemoryManager", () => {
    const memory = new MemoryManager();

    it("stores session data", () => {
        memory.saveSession({ user: "Alice", score: 9 });
        const sessions = memory.getAllSessions();
        expect(sessions.length).toBeGreaterThan(0);
    });

    it("summarizes previous sessions", () => {
        memory.saveSession({ user: "Bob", score: 7 });
        const summary = memory.summarizeSessions();
        expect(summary.averageScore).toBeGreaterThan(0);
    });
});
