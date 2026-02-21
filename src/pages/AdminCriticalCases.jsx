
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
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans p-8 md:p-12 selection:bg-rose-100">
            <div className="max-w-7xl mx-auto space-y-12">

                {/* Header */}
                <div className="flex flex-col gap-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-all w-fit font-bold group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span>System Dashboard</span>
                    </button>

                    <div className="flex items-center gap-6">
                        <div className="p-4 bg-rose-600 border border-rose-700 rounded-3xl shadow-lg shadow-rose-200">
                            <AlertTriangle className="w-10 h-10 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Critical Triage</h1>
                            <p className="text-slate-500 mt-1 font-medium text-lg">Immediate attention required for these prioritized profiles.</p>
                        </div>
                    </div>
                </div>

                {/* Table Section */}
                <div className="rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-200">
                    <RiskTable data={criticalData} variant="light" />
                </div>

            </div>
        </div>
    );
};

export default AdminCriticalCases;

