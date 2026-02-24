import express from "express";
import { createSession, getSessions } from "../controllers/sessionController";

const router = express.Router();

router.post("/", createSession);
router.get("/", getSessions);

export default router;
