
import React, { useState, useMemo, useEffect } from 'react';
import StatCard from '../components/StatCard';
import RiskTable from '../components/RiskTable';
import RiskTrendChart from '../components/RiskTrendChart';
import RiskDistributionCard from '../components/RiskDistributionCard';
import CriticalAlerts from '../components/CriticalAlerts';
import LoadingState from '../components/ui/LoadingState';
import { useAdminData } from '../context/AdminDataContext';
import {
    timeRangeData
} from '../lib/mockData';
import { ChevronDown, Calendar, Users, AlertCircle, Shield } from 'lucide-react';

const AdminDashboard = () => {
    const { users, logs, alerts, getDashboardStats } = useAdminData();
    const statsFromContext = getDashboardStats();

    const [timeRange, setTimeRange] = useState('Last 7 Days');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    // Memoized active data for trend charts
    const activeData = useMemo(() => timeRangeData[timeRange], [timeRange]);

    // System Health Logic (Updated for Light Theme)
    const systemHealth = React.useMemo(() => {
        const highRiskUsers = users.filter(u => u.riskScore > 85).length;
        const totalUsers = users.length;
        const escalations = alerts.escalationsToday;

        if (highRiskUsers / totalUsers > 0.15 || escalations > 10) return {
            status: 'High Alert',
            color: 'text-rose-600',
            bg: 'bg-rose-50',
            border: 'border-rose-200',
            dot: 'bg-rose-600',
            glow: 'shadow-sm',
            description: 'Immediate clinical review required for multiple critical cases.'
        };
        if (highRiskUsers / totalUsers > 0.05) return {
            status: 'Elevated Risk',
            color: 'text-amber-600',
            bg: 'bg-amber-50',
            border: 'border-amber-200',
            dot: 'bg-amber-600',
            glow: 'shadow-sm',
            description: 'System-wide stress markers trending above baseline.'
        };
        return {
            status: 'Stable',
            color: 'text-emerald-600',
            bg: 'bg-emerald-50',
            border: 'border-emerald-200',
            dot: 'bg-emerald-600',
            glow: 'shadow-sm',
            description: 'Global heuristic patterns within expected psychological safety bounds.'
        };
    }, [users, alerts]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
                <LoadingState message="Initializing monitoring dashboard..." />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2">
                    <div className="flex flex-col md:flex-row md:items-end gap-x-8 gap-y-3">
                        <div>
                            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Admin Insights</h1>
                            <p className="text-slate-500 mt-1 font-medium">Real-time heuristics and student risk monitoring.</p>
                        </div>

                        {/* System Health Indicator */}
                        <div className={`flex items-center gap-2.5 px-4 py-1.5 rounded-full border ${systemHealth.bg} ${systemHealth.border} ${systemHealth.glow} transition-all duration-300 mb-1 w-fit`}>
                            <div className={`w-2 h-2 rounded-full ${systemHealth.dot} animate-pulse`} />
                            <span className={`text-xs font-bold uppercase tracking-wider ${systemHealth.color}`}>
                                {systemHealth.status}
                            </span>
                        </div>
                    </div>

                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center gap-2.5 bg-white border border-slate-200 hover:border-indigo-400 hover:text-indigo-600 text-slate-600 px-5 py-2.5 rounded-xl transition-all shadow-sm active:scale-95 font-semibold text-sm"
                        >
                            <Calendar className="w-4 h-4" />
                            <span>{timeRange}</span>
                            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isDropdownOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setIsDropdownOpen(false)}
                                />
                                <div className="absolute right-0 mt-3 w-52 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 py-2 animate-in fade-in zoom-in duration-200 origin-top-right overflow-hidden">
                                    {['Last 7 Days', 'Last 30 Days', 'Last 3 Months'].map((range) => (
                                        <button
                                            key={range}
                                            onClick={() => {
                                                setTimeRange(range);
                                                setIsDropdownOpen(false);
                                            }}
                                            className={`w-full text-left px-5 py-3 text-sm transition-colors hover:bg-slate-50 ${timeRange === range ? 'text-indigo-600 font-bold bg-indigo-50/50' : 'text-slate-600'
                                                }`}
                                        >
                                            {range}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        title="Total Active"
                        value={statsFromContext.totalUsers}
                        icon={Users}
                        trend="+3.4%"
                        trendUp={true}
                        variant="light"
                    />
                    <StatCard
                        title="Risk Cases"
                        value={statsFromContext.highRiskCount}
                        icon={AlertCircle}
                        trend="+2"
                        trendUp={false}
                        variant="light"
                    />
                    <StatCard
                        title="Average Score"
                        value={statsFromContext.avgScore}
                        icon={Shield}
                        trend="-0.8%"
                        trendUp={true}
                        variant="light"
                    />
                    <StatCard
                        title="Escalations"
                        value={alerts.escalationsToday}
                        icon={AlertCircle}
                        trend="+1"
                        trendUp={true}
                        variant="light"
                    />
                </div>

                {/* Critical Alerts Section */}
                <div className="rounded-3xl overflow-hidden shadow-sm border border-slate-200">
                    <CriticalAlerts data={alerts} variant="light" />
                </div>

                {/* Analytics Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 min-w-0 h-[450px]">
                        <RiskTrendChart data={activeData.trend} variant="light" />
                    </div>
                    <div className="lg:col-span-1 min-w-0 h-[450px]">
                        <RiskDistributionCard data={(() => {
                            const counts = users.reduce((acc, user) => {
                                const level = user.riskLevel;
                                acc[level] = (acc[level] || 0) + 1;
                                return acc;
                            }, {});
                            const total = users.length;
                            return [
                                { name: 'Low Risk', value: Math.round(((counts['Low'] || 0) / total) * 100), color: '#10b981' },
                                { name: 'Medium Risk', value: Math.round(((counts['Medium'] || 0) / total) * 100), color: '#f59e0b' },
                                { name: 'High Risk', value: Math.round(((counts['High'] || 0) / total) * 100), color: '#ef4444' },
                            ];
                        })()} variant="light" />
                    </div>
                </div>

                {/* Risk Monitoring Section */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                    <RiskTable data={users} variant="light" />
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
