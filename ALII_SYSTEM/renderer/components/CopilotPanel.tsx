import React from "react";

interface CopilotPanelProps {
    hints: string[];
}

const CopilotPanel: React.FC<CopilotPanelProps> = ({ hints }) => (
    <div className="w-64 p-4 bg-gray-900 text-gray-100 flex flex-col gap-2 overflow-y-auto">
        <h3 className="text-lg font-semibold mb-2">Copilot Hints</h3>
        {hints.length === 0 ? (
            <p className="text-gray-400">No hints yet...</p>
        ) : (
            hints.map((hint, idx) => (
                <div key={idx} className="p-2 bg-gray-800 rounded animate-fade-in">
                    {hint}
                </div>
            ))
        )}
    </div>
);

export default CopilotPanel;
