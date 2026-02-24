// backend/services/privacyService.ts
import fs from "fs";
import path from "path";

export class PrivacyService {
    // Delete raw voice files older than 7 days
    static autoDeleteVoiceData(voiceFolder: string) {
        const files = fs.readdirSync(voiceFolder);
        const now = Date.now();
        files.forEach(file => {
            const fullPath = path.join(voiceFolder, file);
            const stats = fs.statSync(fullPath);
            const ageDays = (now - stats.mtimeMs) / (1000 * 60 * 60 * 24);
            if (ageDays > 7) fs.unlinkSync(fullPath);
        });
    }

    // Export only analytics (no raw data)
    static exportAnalytics(analyticsData: any, exportPath: string) {
        fs.writeFileSync(exportPath, JSON.stringify(analyticsData, null, 2));
    }
}
