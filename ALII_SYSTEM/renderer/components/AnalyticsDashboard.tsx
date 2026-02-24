import React, { useEffect, useState } from "react";
import { AnalyticsReport } from "../../backend/services/analyticsService";

interface AnalyticsDashboardProps {
    analyticsService: any; // pass instance of AnalyticsService
    userId: string;
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ analyticsService, userId }) => {
    const [report, setReport] = useState<AnalyticsReport | null>(null);

    useEffect(() => {
        async function fetchAnalytics() {
            const data = await analyticsService.generateUserAnalytics(userId);
            setReport(data);
        }
        fetchAnalytics();
    }, [userId]);

    if (!report) return <div>Loading analytics...</div>;

    return (
        <div className="p-6 bg-white rounded shadow-md">
            <h2 className="text-2xl font-bold mb-4">Interview Analytics</h2>
            <ul className="mb-4">
                <li>Keyword Coverage: {report.keywordCoverage.toFixed(2)}%</li>
                <li>STAR Compliance: {report.starCompliance.toFixed(2)}%</li>
                <li>Depth Score: {report.depthScore.toFixed(2)}%</li>
                <li>Clarity Score: {report.clarityScore.toFixed(2)}%</li>
            </ul>
            <h3 className="text-xl font-semibold">30-Day Improvement Plan</h3>
            <ol className="list-decimal list-inside">
                {report.improvementPlan.map((item, idx) => (
                    <li key={idx}>{item}</li>
                ))}
            </ol>
            <button
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={() => analyticsService.exportReport(userId, `report_${userId}.csv`)}
            >
                Export Report (CSV)
            </button>
        </div>
    );
};

export default AnalyticsDashboard;
