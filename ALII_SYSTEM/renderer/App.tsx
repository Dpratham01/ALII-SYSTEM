import React from "react";
import InterviewRoom from "./components/InterviewRoom";
import CopilotPanel from "./components/CopilotPanel";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import HistoryView from "./components/HistoryView";

const App: React.FC = () => {
    return (
        <div className="app-container flex">
            <InterviewRoom />
            <CopilotPanel />
            {/* AnalyticsDashboard and HistoryView can be routed or modals */}
        </div>
    );
};

export default App;
