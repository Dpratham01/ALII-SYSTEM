import React from "react";

interface ProgressBarProps {
    progress: number; // 0-100
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => (
    <div className="w-full bg-gray-700 rounded h-2">
        <div className="bg-green-500 h-2 rounded transition-all" style={{ width: `${progress}%` }} />
    </div>
);

export default ProgressBar;
