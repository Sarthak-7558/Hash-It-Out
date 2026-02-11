
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Activity, Moon, Smartphone, Users as UsersIcon } from 'lucide-react';
import { userDetailsData, riskTrendData } from '../lib/mockData';
import RiskBadge from '../components/RiskBadge';
import RiskTrendChart from '../components/RiskTrendChart';

// Metric Bar Component defined within the file for simplicity
const MetricBar = ({ label, value, icon: Icon, color }) => (
    <div>
        <div className="flex justify-between text-sm mb-1.5">
            <div className="flex items-center gap-2 text-slate-300">
                <Icon className="w-4 h-4 text-slate-500" />
                <span>{label}</span>
            </div>
            <span className="font-bold text-slate-100">{value}%</span>
        </div>
        <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }}></div>
        </div>
    </div>
);

const AdminUserDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    // Fallback to default if ID not found in mock data for demo purposes
    const user = userDetailsData[id] || { ...userDetailsData['default'], id: id, name: `User ${id}` };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors mb-4"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Dashboard</span>
                </button>

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl font-bold text-slate-100">{user.name}</h1>
                            <RiskBadge level={user.riskLevel} />
                        </div>
                        <p className="text-slate-400 mt-1 flex items-center gap-2">
                            <span className="font-mono text-xs bg-slate-900 px-2 py-1 rounded border border-slate-800">{user.id}</span>
                            <span>•</span>
                            <span>{user.affiliation}</span>
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-slate-400">Last Check-in</p>
                        <p className="text-slate-200 font-medium flex items-center gap-2 justify-end">
                            <Clock className="w-4 h-4 text-indigo-400" />
                            {user.lastCheckIn}
                        </p>
                    </div>
                </div>

                {/* content grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Column: Summary & Breakdown */}
                    <div className="space-y-6">
                        {/* Risk Score Card */}
                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800 rounded-2xl p-6 shadow-xl">
                            <h3 className="text-slate-400 text-sm font-medium mb-1">Overall Risk Score</h3>
                            <div className="flex items-end gap-3">
                                <span className="text-5xl font-bold text-slate-100">{user.riskScore}</span>
                                <span className="text-slate-400 text-sm mb-1.5">/ 100</span>
                            </div>
                            <div className="mt-4 pt-4 border-t border-slate-700/50">
                                <p className="text-sm font-medium text-slate-300">Status: <span className="text-indigo-400">{user.status}</span></p>
                            </div>
                        </div>

                        {/* Signal Breakdown */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                            <h3 className="text-lg font-semibold text-slate-100 mb-4">Signal Breakdown</h3>
                            <div className="space-y-4">
                                <MetricBar label="Voice Sentiment (Negative)" value={user.metrics.sentiment} icon={Activity} color="bg-rose-500" />
                                <MetricBar label="Sleep Irregularity" value={user.metrics.sleep} icon={Moon} color="bg-indigo-500" />
                                <MetricBar label="Screen Overuse" value={user.metrics.screenTime} icon={Smartphone} color="bg-amber-500" />
                                <MetricBar label="Social Isolation" value={user.metrics.isolation} icon={UsersIcon} color="bg-teal-500" />
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Span 2): Chart & Logs */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Chart Reuse: Wrapping in a card style */}
                        <div className="h-[350px]">
                            <RiskTrendChart data={riskTrendData} />
                        </div>

                        {/* Intervention Log */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                            <h3 className="text-lg font-semibold text-slate-100 mb-4">Intervention Log</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-950/30 text-slate-400 text-xs uppercase">
                                        <tr>
                                            <th className="px-4 py-3 rounded-l-lg">Date</th>
                                            <th className="px-4 py-3">Type</th>
                                            <th className="px-4 py-3 rounded-r-lg">Notes</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-800/50">
                                        {user.interventionLog.length > 0 ? (
                                            user.interventionLog.map((log, idx) => (
                                                <tr key={idx} className="hover:bg-slate-800/30">
                                                    <td className="px-4 py-3 text-sm text-slate-300 whitespace-nowrap">{log.date}</td>
                                                    <td className="px-4 py-3 text-sm">
                                                        <span className="bg-slate-800 text-slate-200 px-2 py-1 rounded text-xs border border-slate-700">
                                                            {log.type}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-slate-400">{log.notes}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="3" className="px-4 py-6 text-center text-slate-500 italic">No recent interventions recorded.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUserDetails;
