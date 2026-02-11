
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Activity, Moon, Smartphone, Users as UsersIcon, Brain, AlertCircle, Calendar, ShieldAlert, UserCheck, CheckCircle } from 'lucide-react';
import { userDetailsData, riskTrendData } from '../lib/mockData';
import RiskBadge from '../components/RiskBadge';
import RiskTrendChart from '../components/RiskTrendChart';

// Metric Bar Component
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

    // Fallback or fetch logic
    const user = userDetailsData[id] || {
        ...userDetailsData['default'],
        id: id,
        name: `User ${id}`,
        aiAnalysis: 'Insufficient data for detailed AI analysis.',
        stressContext: 'Unknown'
    };

    const isHighRisk = user.riskScore > 80;

    const [interventionStatus, setInterventionStatus] = useState(user.status === 'Critical Attention Needed' ? 'Under Review' : 'Monitoring');

    // Logic: Professional assignment only allowed if Under Review OR Risk > 85
    const canEscalate = interventionStatus === 'Under Review' || user.riskScore > 85;

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6 md:p-8 selection:bg-indigo-500/30">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Navigation */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Dashboard</span>
                </button>

                {/* Header Section */}
                <header className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-slate-800/50 pb-8">
                    <div>
                        <div className="flex items-center gap-4 mb-2">
                            <h1 className="text-4xl font-bold text-slate-100 tracking-tight">{user.name}</h1>
                            <RiskBadge level={user.riskLevel} />
                        </div>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-400">
                            <span className="flex items-center gap-2 font-mono text-sm bg-slate-900 px-2 py-1 rounded border border-slate-800 text-slate-500">
                                {user.id}
                            </span>
                            <span className="text-slate-600">•</span>
                            <span className="text-sm">{user.affiliation}</span>

                            {user.stressContext && (
                                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${isHighRisk ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'}`}>
                                    {user.stressContext}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="text-sm text-slate-400 mb-1">Last Check-in</p>
                        <div className="flex items-center justify-end gap-2 text-slate-200 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800">
                            <Clock className="w-4 h-4 text-indigo-400" />
                            <span className="font-mono text-sm">{user.lastCheckIn}</span>
                        </div>
                    </div>
                </header>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Left Column (4 cols) */}
                    <div className="lg:col-span-4 space-y-6">

                        {/* Risk Assessment Summary Card */}
                        {/* AI Risk Interpretation (Dynamic) */}
                        <div className={`bg-slate-900 border-l-4 border-y border-r rounded-2xl p-6 relative overflow-hidden transition-all hover:shadow-lg ${user.riskScore > 85 ? 'border-l-red-500 border-slate-800 shadow-[0_0_15px_rgba(239,68,68,0.15)]' :
                                user.riskScore > 65 ? 'border-l-amber-500 border-slate-800' :
                                    'border-l-emerald-500 border-slate-800'
                            }`}>
                            <div className="flex items-start gap-4 z-10 relative">
                                <div className={`p-2 rounded-lg shrink-0 ${user.riskScore > 85 ? 'bg-red-500/10' :
                                        user.riskScore > 65 ? 'bg-amber-500/10' :
                                            'bg-emerald-500/10'
                                    }`}>
                                    <Brain className={`w-6 h-6 ${user.riskScore > 85 ? 'text-red-400' :
                                            user.riskScore > 65 ? 'text-amber-400' :
                                                'text-emerald-400'
                                        }`} />
                                </div>
                                <div className="flex-1">
                                    <h3 className={`font-semibold mb-2 ${user.riskScore > 85 ? 'text-red-100' :
                                            user.riskScore > 65 ? 'text-amber-100' :
                                                'text-emerald-100'
                                        }`}>AI Risk Interpretation</h3>

                                    <div className="text-slate-300 text-sm leading-relaxed space-y-2 mb-4">
                                        {(() => {
                                            const riskText = [];
                                            // Dynamic Rule Engine
                                            if (user.riskScore > 85) riskText.push("High probability of acute psychological distress detected.");
                                            if (user.metrics.sleep > 80) riskText.push("Severe sleep disruption observed over recent period.");
                                            if (user.metrics.sentiment > 80) riskText.push("Elevated stress markers detected in voice sentiment analysis.");
                                            if (user.metrics.isolation > 75) riskText.push("Indicators of social withdrawal present.");
                                            if (user.metrics.screenTime > 85) riskText.push("Excessive digital engagement pattern detected.");

                                            // Fallback
                                            if (riskText.length === 0) return "User currently under moderate monitoring. No severe behavioral spikes detected.";

                                            return riskText.join(" ");
                                        })()}
                                    </div>

                                    {/* Action & Confidence */}
                                    <div className="bg-slate-950/50 rounded-lg p-3 border border-slate-800/50">
                                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Recommended Action</p>
                                        <p className="text-sm text-slate-200 mb-2">
                                            {user.riskScore > 85 ? "Immediate administrative review and structured follow-up within 48 hours." :
                                                user.riskScore > 65 ? "Continue monitoring with scheduled AI check-ins." :
                                                    "No urgent intervention required. Maintain periodic monitoring."}
                                        </p>

                                        <div className="flex justify-end border-t border-slate-800/50 pt-2 mt-2">
                                            <span className="text-xs text-slate-500 font-mono">
                                                Model Confidence: {(() => {
                                                    const highSignals = [
                                                        user.metrics.sleep > 75,
                                                        user.metrics.sentiment > 75,
                                                        user.metrics.isolation > 75,
                                                        user.metrics.screenTime > 75
                                                    ].filter(Boolean).length;

                                                    if (highSignals >= 3) return "90%";
                                                    if (highSignals === 2) return "80%";
                                                    return "70%";
                                                })()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Risk Score Visual */}
                        <div className={`rounded-2xl p-6 border ${isHighRisk ? 'bg-red-950/10 border-red-500/20' : 'bg-slate-900 border-slate-800'} relative overflow-hidden`}>
                            {isHighRisk && <div className="absolute inset-0 bg-red-500/5 animate-pulse pointer-events-none"></div>}

                            <h3 className="text-slate-400 text-sm font-medium mb-4 text-center">Current Risk Score</h3>
                            <div className="flex justify-center items-baseline gap-1 relative z-10">
                                <span className={`text-7xl font-bold tracking-tighter ${isHighRisk ? 'text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]' : 'text-slate-100'}`}>
                                    {user.riskScore}
                                </span>
                                <span className="text-slate-500 text-xl font-medium">/ 100</span>
                            </div>
                            <p className={`text-center mt-4 text-sm font-medium ${isHighRisk ? 'text-red-400' : 'text-slate-400'}`}>
                                {user.status}
                            </p>
                        </div>

                        {/* Signal Breakdown */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                            <h3 className="text-slate-200 font-semibold mb-6 flex items-center gap-2">
                                <Activity className="w-4 h-4 text-slate-500" />
                                Key Indicators
                            </h3>
                            <div className="space-y-5">
                                <MetricBar label="Voice Sentiment" value={user.metrics.sentiment} icon={Activity} color="bg-rose-500" />
                                <MetricBar label="Sleep Irregularity" value={user.metrics.sleep} icon={Moon} color="bg-indigo-500" />
                                <MetricBar label="Screen Usage" value={user.metrics.screenTime} icon={Smartphone} color="bg-amber-500" />
                                <MetricBar label="Isolation Index" value={user.metrics.isolation} icon={UsersIcon} color="bg-teal-500" />
                            </div>
                        </div>

                        {/* Smart Escalation Panel */}
                        <div className={`bg-slate-900 border ${interventionStatus === 'Escalated to Professional' ? 'border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'border-slate-800'} rounded-2xl p-6 transition-all duration-300`}>
                            <h3 className="text-slate-200 font-semibold mb-6 flex items-center gap-2">
                                <ShieldAlert className={`w-5 h-5 ${interventionStatus === 'Escalated to Professional' ? 'text-red-500' : 'text-slate-500'}`} />
                                Intervention Control Panel
                            </h3>

                            <div className="space-y-6">
                                {/* Status Selector */}
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wide">Current Status</label>
                                    <select
                                        value={interventionStatus}
                                        onChange={(e) => setInterventionStatus(e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
                                    >
                                        <option value="Monitoring">Monitoring (AI)</option>
                                        <option value="Under Review">Under Review</option>
                                        <option value="Escalated to Professional">Escalated to Professional</option>
                                        <option value="Resolved">Resolved</option>
                                    </select>
                                </div>

                                {/* Action Actions */}
                                <div>
                                    <button
                                        onClick={() => setInterventionStatus('Escalated to Professional')}
                                        disabled={!canEscalate}
                                        className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all ${canEscalate
                                            ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20'
                                            : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                                            }`}
                                        title={!canEscalate ? "Escalation only available for High Risk (>85) or Under Review cases" : ""}
                                    >
                                        <UserCheck className="w-4 h-4" />
                                        Assign Professional
                                    </button>
                                    {!canEscalate && (
                                        <p className="text-xs text-slate-500 mt-2 text-center">
                                            Escalation available only after review or high-risk threshold.
                                        </p>
                                    )}
                                </div>

                                {/* Feedback Messages */}
                                {interventionStatus === 'Escalated to Professional' && (
                                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 flex items-start gap-3">
                                        <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                                        <p className="text-xs text-red-200">
                                            Case escalated. Professional notification sent.
                                        </p>
                                    </div>
                                )}

                                {interventionStatus === 'Resolved' && (
                                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 flex items-start gap-3">
                                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                                        <p className="text-xs text-emerald-200">
                                            Case marked as resolved. AI monitoring reduced.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>

                    {/* Right Column (8 cols) */}
                    <div className="lg:col-span-8 space-y-6">

                        {/* Risk Trend Chart */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
                            <h3 className="text-slate-200 font-semibold mb-6">7-Day Risk Trajectory</h3>
                            <div className="h-[300px]">
                                <RiskTrendChart data={riskTrendData} />
                            </div>
                        </div>

                        {/* Vertical Timeline Intervention Log */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                            <h3 className="text-slate-200 font-semibold mb-6 flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-slate-500" />
                                Intervention Timeline
                            </h3>

                            <div className="relative pl-4 space-y-0">
                                {/* Vertical Line */}
                                <div className="absolute top-2 bottom-0 left-[23px] w-px bg-slate-800"></div>

                                {user.interventionLog.map((log, index) => (
                                    <div key={index} className="flex gap-6 relative pb-8 last:pb-0 group">
                                        {/* Dot */}
                                        <div className="relative z-10 text-center">
                                            <div className="w-5 h-5 rounded-full bg-slate-900 border-2 border-indigo-500/50 group-hover:border-indigo-500 transition-colors shadow-[0_0_0_4px_rgba(15,23,42,1)]"></div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 -mt-1.5">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1">
                                                <span className="text-sm font-semibold text-slate-200">{log.type}</span>
                                                <span className="text-xs font-mono text-slate-500">{log.date}</span>
                                            </div>
                                            <div className="bg-slate-950/50 border border-slate-800/50 rounded-lg p-3 text-sm text-slate-400 group-hover:border-slate-700 transition-colors">
                                                {log.notes}
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {user.interventionLog.length === 0 && (
                                    <p className="text-slate-500 italic text-sm pl-8">No interventions recorded yet.</p>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUserDetails;
