import express from "express";
import sessionRoutes from "./routes/sessionRoutes";
import cors from "cors";
// backend/server.ts
import { app, ipcMain } from 'electron';
import { InterviewOrchestrator } from './core/InterviewOrchestrator';

const orchestrator = new InterviewOrchestrator();

ipcMain.on('start-session', async (event, userProfile) => {
    await orchestrator.startSession(userProfile);
});

ipcMain.on('submit-answer', async (event, answer) => {
    await orchestrator.submitAnswer(answer);
});

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/sessions", sessionRoutes);

const PORT = 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
