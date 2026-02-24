import { openDB } from "../utils/db";
import { Session } from "../models/sessionModel";

export const createSession = async (req, res) => {
    const { userId, role, data } = req.body;
    const db = await openDB();
    const result = await db.run(
        "INSERT INTO sessions (userId, role, timestamp, data) VALUES (?, ?, ?, ?)",
        [userId, role, new Date().toISOString(), JSON.stringify(data)]
    );
    res.json({ id: result.lastID });
};

export const getSessions = async (req, res) => {
    const db = await openDB();
    const sessions: Session[] = await db.all("SELECT * FROM sessions");
    res.json(sessions);
};
