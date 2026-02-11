
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import RiskTable from '../components/RiskTable';
import { riskMonitoringData } from '../lib/mockData';

const AdminCriticalCases = () => {
    const navigate = useNavigate();

    // Filter for high risk (e.g., score > 80) and sort descending
    const criticalData = riskMonitoringData
        .filter(user => user.riskScore > 80)
        .sort((a, b) => b.riskScore - a.riskScore);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6 md:p-8 selection:bg-red-500/30">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col gap-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors w-fit"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Dashboard</span>
                    </button>

                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                            <AlertTriangle className="w-8 h-8 text-red-500" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-slate-100">Critical Risk Cases</h1>
                            <p className="text-slate-400 mt-1">Users requiring immediate attention and intervention.</p>
                        </div>
                    </div>
                </div>

                {/* Table Section */}
                <div className="border border-red-500/20 rounded-2xl shadow-[0_0_20px_rgba(239,68,68,0.05)] overflow-hidden">
                    <RiskTable data={criticalData} />
                </div>

            </div>
        </div>
    );
};

export default AdminCriticalCases;
