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
        <div className="flex justify-between text-sm mb-1.5">
            <div className="flex items-center gap-2 text-slate-300">
                <Icon className="w-4 h-4 text-slate-500" />
                <span>{label}</span>
            </div>
            <span className="font-bold text-slate-100">{value}%</span>
        </div>
        <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden">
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
            <div className="min-h-screen bg-slate-950 p-8 flex items-center justify-center">
                <LoadingState message={`Retrieving clinical profile for ${id}...`} />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-slate-950 p-8 flex items-center justify-center">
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
        <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Users</span>
                </button>

                {/* Header */}
                <header className="flex justify-between border-b border-slate-800 pb-6">
                    <div>
                        <div className="flex items-center gap-4 mb-2">
                            <h1 className="text-3xl font-bold">{user.name}</h1>
                            <RiskBadge level={user.riskLevel} />
                        </div>
                        <p className="text-slate-400 text-sm">{user.affiliation}</p>
                    </div>

                    <div className="text-right">
                        <p className="text-sm text-slate-400">Last Check-in</p>
                        <div className="flex items-center gap-2 mt-1 text-slate-200">
                            <Clock className="w-4 h-4 text-indigo-400" />
                            <span className="text-sm">{user.lastCheckIn}</span>
                        </div>
                    </div>
                </header>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* LEFT */}
                    <div className="lg:col-span-4 space-y-6">

                        {/* Risk Score */}
                        <div className={`rounded-2xl p-6 border ${isHighRisk ? 'border-red-500/40' : 'border-slate-800'} bg-slate-900`}>
                            <h3 className="text-sm text-slate-400 text-center mb-4">
                                Current Risk Score
                            </h3>
                            <div className="text-center">
                                <span className={`text-6xl font-bold ${isHighRisk ? 'text-red-500' : 'text-white'}`}>
                                    {user.riskScore}
                                </span>
                                <span className="text-slate-500 text-xl"> / 100</span>
                            </div>
                        </div>

                        {/* Intervention Panel */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                            <h3 className="font-semibold mb-4 flex items-center gap-2">
                                <ShieldAlert className="w-5 h-5 text-slate-400" />
                                Intervention Panel
                            </h3>

                            <select
                                value={user?.status || 'Monitoring'}
                                onChange={(e) => updateUserStatus(id, e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 text-sm rounded-lg p-2.5 mb-4"
                            >
                                <option value="Monitoring">Monitoring</option>
                                <option value="Under Review">Under Review</option>
                                <option value="Escalated to Professional">Escalated</option>
                                <option value="Resolved">Resolved</option>
                            </select>

                            <button
                                onClick={() => updateUserStatus(id, 'Escalated to Professional')}
                                disabled={!canEscalate}
                                className={`w-full py-2 rounded-lg text-sm font-medium transition ${canEscalate
                                    ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20'
                                    : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                                    }`}
                            >
                                Assign Professional
                            </button>

                            {/* Feedback Messages */}
                            {user.status === 'Escalated to Professional' && (
                                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 flex items-start gap-3 mt-4 animate-in fade-in duration-300">
                                    <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                                    <p className="text-xs text-red-200">
                                        Case escalated. Professional notification sent.
                                    </p>
                                </div>
                            )}

                            {user.status === 'Resolved' && (
                                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 flex items-start gap-3 mt-4 animate-in fade-in duration-300">
                                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                                    <p className="text-xs text-emerald-200">
                                        Case marked as resolved. AI monitoring reduced.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="lg:col-span-8 space-y-6">

                        {/* Risk Trend */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                            <h3 className="font-semibold mb-6">
                                7-Day Risk Trajectory
                            </h3>
                            <div className="h-[300px]">
                                <RiskTrendChart data={riskTrendData} />
                            </div>
                        </div>

                        {/* Metric Breakdown */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                            <h3 className="text-slate-200 font-semibold mb-6 flex items-center gap-2">
                                <Activity className="w-4 h-4 text-slate-500" />
                                Diagnostic Signal Breakdown
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                                <MetricBar label="Voice Sentiment" value={user.metrics.sentiment} icon={Activity} color="bg-rose-500" />
                                <MetricBar label="Sleep Pattern" value={user.metrics.sleep} icon={Moon} color="bg-indigo-500" />
                                <MetricBar label="Digital Engagement" value={user.metrics.screenTime} icon={Smartphone} color="bg-amber-500" />
                                <MetricBar label="Social Isolation" value={user.metrics.isolation} icon={UsersIcon} color="bg-teal-500" />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUserDetails;
