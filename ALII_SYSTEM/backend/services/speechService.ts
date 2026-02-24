import { Readable } from "stream";
import { spawn } from "child_process";

export interface SpeechMetrics {
    fillerWordsCount: number;
    averagePause: number;       // seconds
    wordsPerMinute: number;
    confidenceScore: number;    // 0-100
    clarityScore: number;       // 0-100
}

// Optional list of common filler words
const FILLER_WORDS = ["um", "uh", "like", "you know", "so", "actually", "basically", "well"];

export class SpeechService {
    constructor() {}

    // Convert speech stream to text (stub: integrate Whisper or Vosk)
    async transcribeSpeech(audioStream: Readable): Promise<string> {
        // Example: placeholder, replace with real STT model
        return new Promise((resolve) => {
            let transcript = "";
            audioStream.on("data", (chunk) => {
                transcript += chunk.toString(); // in real case, process audio
            });
            audioStream.on("end", () => resolve(transcript));
        });
    }

    // Analyze speech metrics from text + audio timestamps
    analyzeSpeech(transcript: string, audioDurationSec: number): SpeechMetrics {
        const words = transcript.split(/\s+/).filter(Boolean);
        const totalWords = words.length;

        // 1️⃣ Filler words count
        const fillerWordsCount = words.filter((w) => FILLER_WORDS.includes(w.toLowerCase())).length;

        // 2️⃣ Speaking pace (words per minute)
        const wordsPerMinute = totalWords / (audioDurationSec / 60);

        // 3️⃣ Average pause heuristic (simple estimate)
        const averagePause = audioDurationSec / (totalWords + 1);

        // 4️⃣ Confidence score (placeholder: use pitch, tone, speed)
        let confidenceScore = Math.min(100, 50 + wordsPerMinute / 2 - fillerWordsCount);
        confidenceScore = Math.max(0, confidenceScore);

        // 5️⃣ Clarity score (simple heuristic)
        const clarityScore = Math.min(100, 80 - fillerWordsCount * 2);

        return { fillerWordsCount, averagePause, wordsPerMinute, confidenceScore, clarityScore };
    }

    // Full real-time pipeline stub
    async processAudioStream(audioStream: Readable, durationSec: number) {
        const transcript = await this.transcribeSpeech(audioStream);
        const metrics = this.analyzeSpeech(transcript, durationSec);
        return { transcript, metrics };
    }
}
