import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Clock,
    Activity,
    Moon,
    Smartphone,
    Users as UsersIcon,
    Brain,
    AlertCircle,
    Calendar,
    ShieldAlert,
    UserCheck,
    CheckCircle
} from 'lucide-react';

import { riskTrendData } from '../lib/mockData';
import RiskBadge from '../components/RiskBadge';
import RiskTrendChart from '../components/RiskTrendChart';
import LoadingState from '../components/ui/LoadingState';
import ErrorState from '../components/ui/ErrorState';
import { useAdminData } from '../context/AdminDataContext';

const MetricBar = ({ label, value, icon: Icon, color }) => (
    <div>
        <div className="flex justify-between text-sm mb-2">
            <div className="flex items-center gap-2 text-slate-500">
                <Icon className="w-4 h-4 text-slate-400" />
                <span className="font-medium">{label}</span>
            </div>
            <span className="font-bold text-slate-900">{value}%</span>
        </div>
        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
                className={`h-full rounded-full ${color}`}
                style={{ width: `${value}%` }}
            ></div>
        </div>
    </div>
);

const AdminUserDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { users, updateUserStatus } = useAdminData();

    const [isLoading, setIsLoading] = useState(true);

    // Always define user before using in hooks
    const user = users.find(u => u.id === id);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    // After all hooks → conditional rendering
    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
                <LoadingState message={`Retrieving clinical profile for ${id}...`} />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
                <ErrorState
                    message={`The user profile with ID "${id}" could not be located.`}
                    onRetry={() => navigate('/app/admin-users')}
                />
            </div>
        );
    }

    const isHighRisk = user.riskScore > 80;
    const canEscalate = user.status === 'Under Review' || user.riskScore > 85;

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-8 md:p-10">
            <div className="max-w-7xl mx-auto space-y-10">

                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-all group font-bold"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span>User Directory</span>
                </button>

                {/* Header */}
                <header className="flex justify-between border-b border-slate-200 pb-8">
                    <div className="space-y-2">
                        <div className="flex items-center gap-5">
                            <h1 className="text-4xl font-extrabold text-slate-900 flex items-center gap-3">
                                {user.name}
                                <span className="text-slate-300 font-light font-mono text-xl">#{user.id}</span>
                            </h1>
                            <RiskBadge level={user.riskLevel} />
                        </div>
                        <p className="text-slate-500 text-lg font-medium">{user.affiliation}</p>
                    </div>

                    <div className="text-right">
                        <p className="text-sm text-slate-400 font-bold uppercase tracking-wider">Analysis Timestamp</p>
                        <div className="flex items-center gap-2 mt-2 text-slate-700 font-bold justify-end">
                            <Clock className="w-5 h-5 text-indigo-500" />
                            <span className="text-lg">{user.lastCheckIn}</span>
                        </div>
                    </div>
                </header>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* LEFT */}
                    <div className="lg:col-span-4 space-y-8">

                        {/* Risk Score */}
                        <div className={`rounded-3xl p-8 border shadow-sm transition-all duration-500 ${isHighRisk ? 'border-rose-200 bg-rose-50/50' : 'border-slate-200 bg-white'}`}>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-6">
                                Composite Risk Index
                            </h3>
                            <div className="text-center relative">
                                <span className={`text-8xl font-black ${isHighRisk ? 'text-rose-600' : 'text-slate-900'}`}>
                                    {user.riskScore}
                                </span>
                                <span className="text-slate-300 text-2xl font-bold ml-2">/100</span>
                                {isHighRisk && (
                                    <div className="absolute -top-2 -right-2">
                                        <AlertCircle className="w-8 h-8 text-rose-500 animate-bounce" />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Intervention Panel */}
                        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
                            <h3 className="font-bold text-slate-900 flex items-center gap-3 text-lg">
                                <ShieldAlert className="w-6 h-6 text-slate-400" />
                                Triage Controls
                            </h3>

                            <div className="space-y-4">
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Current Status</label>
                                <select
                                    value={user?.status || 'Monitoring'}
                                    onChange={(e) => updateUserStatus(id, e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm font-bold rounded-2xl p-4 focus:ring-2 focus:ring-indigo-500/10 outline-none appearance-none cursor-pointer"
                                >
                                    <option value="Monitoring">Monitoring</option>
                                    <option value="Under Review">Under Review</option>
                                    <option value="Escalated to Professional">Escalated</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            </div>

                            <button
                                onClick={() => updateUserStatus(id, 'Escalated to Professional')}
                                disabled={!canEscalate}
                                className={`w-full py-4 rounded-2xl text-sm font-extrabold transition-all shadow-md ${canEscalate
                                    ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-200'
                                    : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-100 shadow-none'
                                    }`}
                            >
                                Dispatch Professional Help
                            </button>

                            {/* Feedback Messages */}
                            {user.status === 'Escalated to Professional' && (
                                <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 flex items-start gap-4 animate-in slide-in-from-top-2 duration-500">
                                    <AlertCircle className="w-5 h-5 text-rose-500 mt-0.5 shrink-0" />
                                    <p className="text-sm text-rose-800 font-medium">
                                        High-priority escalation active. emergency protocol initiated.
                                    </p>
                                </div>
                            )}

                            {user.status === 'Resolved' && (
                                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-start gap-4 animate-in slide-in-from-top-2 duration-500">
                                    <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                                    <p className="text-sm text-emerald-800 font-medium">
                                        Issue resolved. Returning to baseline monitoring.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="lg:col-span-8 space-y-10">

                        {/* Risk Trend */}
                        <RiskTrendChart data={riskTrendData} variant="light" />

                        {/* Metric Breakdown */}
                        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                            <h3 className="text-slate-900 font-bold mb-8 flex items-center gap-3 text-lg">
                                <Activity className="w-6 h-6 text-indigo-500" />
                                Signal Analysis Breakdown
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
                                <MetricBar label="Voice Sentiment Index" value={user.metrics.sentiment} icon={Activity} color="bg-rose-500" />
                                <MetricBar label="Circadian Regularity" value={user.metrics.sleep} icon={Moon} color="bg-indigo-500" />
                                <MetricBar label="Digital Impulse Control" value={user.metrics.screenTime} icon={Smartphone} color="bg-amber-500" />
                                <MetricBar label="Sociometric Isolation" value={user.metrics.isolation} icon={UsersIcon} color="bg-teal-500" />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUserDetails;
