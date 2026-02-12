
import React, { useState, useMemo, useEffect, useRef } from 'react';
import StatCard from '../components/StatCard';
import RiskTable from '../components/RiskTable';
import RiskTrendChart from '../components/RiskTrendChart';
import RiskDistributionCard from '../components/RiskDistributionCard';
import CriticalAlerts from '../components/CriticalAlerts';
import LoadingState from '../components/ui/LoadingState';
import {
    dashboardStats,
    riskMonitoringData,
    riskTrendData,
    riskDistributionData,
    criticalAlertsData,
    timeRangeData
} from '../lib/mockData';
import { ChevronDown, Calendar } from 'lucide-react';

const AdminDashboard = () => {
    const [timeRange, setTimeRange] = useState('Last 7 Days');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    // Simulation State
    const [monitoredUsers, setMonitoredUsers] = useState(riskMonitoringData);
    const [alerts, setAlerts] = useState(criticalAlertsData);
    const [logs, setLogs] = useState([]); // Local simulated logs for this session

    // Dynamic data selector (uses simulated users for stats calculation)
    const activeData = useMemo(() => timeRangeData[timeRange], [timeRange]);

    // Simulation Loop
    useEffect(() => {
        const interval = setInterval(() => {
            setMonitoredUsers(currentUsers => {
                const randomIndex = Math.floor(Math.random() * currentUsers.length);
                const user = { ...currentUsers[randomIndex] };

                // Random drift ±2 to ±5
                const drift = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 2);
                const oldScore = user.riskScore;
                user.riskScore = Math.max(0, Math.min(100, user.riskScore + drift));

                // Update Risk Level
                user.riskLevel = user.riskScore > 85 ? 'High' : user.riskScore > 65 ? 'Medium' : 'Low';

                // Log generation on threshold crossing
                if (oldScore <= 85 && user.riskScore > 85) {
                    const newLog = {
                        id: `SIM-${Date.now()}`,
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        actionType: 'Escalation',
                        userId: user.id,
                        triggerReason: 'Significant risk score elevation detected via behavioral drift.',
                        performedBy: 'AI Monitor',
                        status: 'Alert Sent'
                    };
                    setLogs(prev => [newLog, ...prev]);

                    // Increment alert count for UI consistency
                    setAlerts(prev => ({ ...prev, totalHighRisk: prev.totalHighRisk + 1 }));
                } else if (oldScore <= 65 && user.riskScore > 65) {
                    const newLog = {
                        id: `SIM-${Date.now()}`,
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        actionType: 'AI Action',
                        userId: user.id,
                        triggerReason: 'User transitioned to Medium Risk; initiating periodic check-in.',
                        performedBy: 'AI Assistant',
                        status: 'Notification Sent'
                    };
                    setLogs(prev => [newLog, ...prev]);
                }

                const newList = [...currentUsers];
                newList[randomIndex] = user;
                return newList;
            });
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    // System Health Logic (Updated to use monitoredUsers)
    const systemHealth = React.useMemo(() => {
        const highRiskUsers = monitoredUsers.filter(u => u.riskScore > 85).length;
        const totalUsers = monitoredUsers.length;
        const highRiskPercentage = (highRiskUsers / totalUsers) * 100;
        const escalations = alerts.escalationsToday;

        if (highRiskPercentage > 30 || escalations > 5) {
            return {
                label: 'High Alert Mode',
                color: 'text-red-400',
                bg: 'bg-red-500/10',
                border: 'border-red-500/20',
                dot: 'bg-red-500',
                glow: 'shadow-[0_0_15px_rgba(239,68,68,0.4)]'
            };
        }
        if (highRiskPercentage >= 15 || escalations >= 3) {
            return {
                label: 'Elevated Risk Activity',
                color: 'text-amber-400',
                bg: 'bg-amber-500/10',
                border: 'border-amber-500/20',
                dot: 'bg-amber-500',
                glow: 'shadow-[0_0_15px_rgba(245,158,11,0.4)]'
            };
        }
        return {
            label: 'Stable',
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/20',
            dot: 'bg-emerald-500',
            glow: 'shadow-[0_0_15px_rgba(16,185,129,0.4)]'
        };
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-950 p-8 flex items-center justify-center">
                <LoadingState message="Initializing mental health monitoring dashboard..." />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex flex-col md:flex-row md:items-end gap-x-6 gap-y-2">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-100 tracking-tight">Mental Health Risk Monitoring</h1>
                            <p className="text-slate-400 mt-1">Real-time early intervention analytics and student insights.</p>
                        </div>

                        {/* System Health Indicator */}
                        <div className={`flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border ${systemHealth.bg} ${systemHealth.border} ${systemHealth.glow} transition-all duration-500 mb-1 w-fit`}>
                            <div className={`w-2 h-2 rounded-full ${systemHealth.dot} animate-pulse`} />
                            <span className={`text-sm font-semibold ${systemHealth.color}`}>
                                System Status: {systemHealth.label}
                            </span>
                        </div>
                    </div>

                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 px-4 py-2 rounded-lg transition-all shadow-sm active:scale-95"
                        >
                            <Calendar className="w-4 h-4 text-indigo-400" />
                            <span className="text-sm font-medium">{timeRange}</span>
                            <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isDropdownOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setIsDropdownOpen(false)}
                                />
                                <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-20 py-2 animate-in fade-in zoom-in duration-200 origin-top-right">
                                    {['Last 7 Days', 'Last 30 Days', 'Last 3 Months'].map((range) => (
                                        <button
                                            key={range}
                                            onClick={() => {
                                                setTimeRange(range);
                                                setIsDropdownOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-slate-800 ${timeRange === range ? 'text-indigo-400 font-semibold bg-slate-800/50' : 'text-slate-400'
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

                {/* Critical Alerts Section */}
                <CriticalAlerts data={alerts} />

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {activeData.stats.map((stat, index) => {
                        // Dynamic value injector for live stats
                        let liveValue = stat.value;
                        if (stat.title === 'High Risk Users') {
                            liveValue = monitoredUsers.filter(u => u.riskScore > 85).length.toString();
                        } else if (stat.title === 'Avg Risk Score') {
                            const avg = Math.round(monitoredUsers.reduce((acc, u) => acc + u.riskScore, 0) / monitoredUsers.length);
                            liveValue = avg.toString();
                        }

                        return (
                            <StatCard
                                key={index}
                                title={stat.title}
                                value={liveValue}
                                trend={stat.trend}
                                icon={stat.icon}
                                trendUp={stat.trendUp}
                            />
                        );
                    })}
                </div>

                {/* Analytics Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
                    <div className="lg:col-span-2 h-full">
                        <RiskTrendChart data={activeData.trend} />
                    </div>
                    <div className="lg:col-span-1 h-full">
                        <RiskDistributionCard data={(() => {
                            const counts = monitoredUsers.reduce((acc, user) => {
                                const level = user.riskScore > 85 ? 'High Risk' : user.riskScore > 65 ? 'Medium Risk' : 'Low Risk';
                                acc[level] = (acc[level] || 0) + 1;
                                return acc;
                            }, {});

                            const total = monitoredUsers.length;
                            return [
                                { name: 'Low Risk', value: Math.round(((counts['Low Risk'] || 0) / total) * 100), color: '#10b981' },
                                { name: 'Medium Risk', value: Math.round(((counts['Medium Risk'] || 0) / total) * 100), color: '#f59e0b' },
                                { name: 'High Risk', value: Math.round(((counts['High Risk'] || 0) / total) * 100), color: '#ef4444' }
                            ];
                        })()} />
                    </div>
                </div>

                {/* Risk Monitoring Section */}
                <div className="space-y-4">
                    <RiskTable data={monitoredUsers} />
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
