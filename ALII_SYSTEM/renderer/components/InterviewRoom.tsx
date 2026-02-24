import React, { useState } from "react";
import CopilotPanel from "./CopilotPanel";
import Button from "./Shared/Button";
import Timer from "./Shared/Timer";
import ProgressBar from "./Shared/ProgressBar";

// frontend/components/InterviewRoom.tsx
import { useEffect, useState } from "react";

function StressIndicator({ stressEngine }: { stressEngine: any }) {
    const [level, setLevel] = useState(0);

    useEffect(() => {
        stressEngine.on("stressUpdated", setLevel);
    }, [stressEngine]);

    return (
        <div className="stress-indicator">
            Stress Level: {level}/10
            <div className="stress-bar">
                <div className="stress-fill" style={{ width: `${level * 10}%` }} />
            </div>
        </div>
    );
}

const InterviewRoom: React.FC = () => {
    const [hints, setHints] = useState<string[]>([]);
    const [answer, setAnswer] = useState("");
    const [progress, setProgress] = useState(0);

    const submitAnswer = () => {
        // TODO: send to AI Copilot engine
        setHints(prev => [...prev, "Consider adding STAR structure"]);
        setAnswer("");
        setProgress(prev => Math.min(prev + 10, 100));
    };

    const nextQuestion = () => {
        // TODO: fetch next question from AI Interview engine
        setHints([]);
    };

    return (
        <div className="flex h-full w-full bg-gray-950 text-white">
            {/* Left Panel: AI Interviewer */}
            <div className="w-1/4 p-4 border-r border-gray-700">
                <h2 className="text-xl font-bold mb-2">AI Interviewer</h2>
                <p>Question will appear here...</p>
                <Timer initialSeconds={300} onTimeout={() => alert("Time's up!")} />
                <ProgressBar progress={progress} />
            </div>

            {/* Center Panel: Candidate Response */}
            <div className="flex-1 flex flex-col p-4 gap-4">
                <textarea
                    value={answer}
                    onChange={e => setAnswer(e.target.value)}
                    placeholder="Type your answer here..."
                    className="flex-1 p-2 rounded bg-gray-800 text-white resize-none"
                />
                <div className="flex gap-2 justify-end">
                    <Button label="Submit" onClick={submitAnswer} className="bg-blue-500 hover:bg-blue-600" />
                    <Button label="Next" onClick={nextQuestion} className="bg-green-500 hover:bg-green-600" />
                    <Button label="End Interview" onClick={() => alert("Ending interview")} className="bg-red-500 hover:bg-red-600" />
                </div>
            </div>

            {/* Right Panel: Copilot Hints */}
            <CopilotPanel hints={hints} />
        </div>
    );
};

export default InterviewRoom;
