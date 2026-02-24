// backend/tests/VoiceService.test.ts
import { SpeechService } from "../services/speechService";

describe("SpeechService", () => {
    const service = new SpeechService();

    it("returns confidence score from speech input", async () => {
        const result = await service.analyzeSpeech("I implemented a loop.");
        expect(result.confidenceScore).toBeGreaterThanOrEqual(0);
        expect(result.confidenceScore).toBeLessThanOrEqual(10);
    });

    it("detects filler words", async () => {
        const result = await service.analyzeSpeech("Uh, I, um, implemented a loop.");
        expect(result.fillerWords).toContain("um");
        expect(result.fillerWords).toContain("Uh");
    });
});
