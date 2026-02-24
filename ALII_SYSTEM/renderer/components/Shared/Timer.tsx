import React, { useEffect, useState } from "react";

interface TimerProps {
    initialSeconds: number;
    onTimeout?: () => void;
}

const Timer: React.FC<TimerProps> = ({ initialSeconds, onTimeout }) => {
    const [seconds, setSeconds] = useState(initialSeconds);

    useEffect(() => {
        if (seconds <= 0) {
            onTimeout && onTimeout();
            return;
        }
        const interval = setInterval(() => setSeconds(prev => prev - 1), 1000);
        return () => clearInterval(interval);
    }, [seconds]);

    const minutes = Math.floor(seconds / 60);
    const sec = seconds % 60;

    return <div className="text-sm font-mono">{`${minutes}:${sec < 10 ? "0" : ""}${sec}`}</div>;
};

export default Timer;
