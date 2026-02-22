import React, { useState, useMemo, useEffect } from "react";
import StatCard from "../components/StatCard";
import RiskTable from "../components/RiskTable";
import RiskTrendChart from "../components/RiskTrendChart";
import RiskDistributionCard from "../components/RiskDistributionCard";
import CriticalAlerts from "../components/CriticalAlerts";
import LoadingState from "../components/ui/LoadingState";
import { useAdminData } from "../context/AdminDataContext";
import {
  ChevronDown,
  Calendar,
  Users,
  AlertCircle,
  Shield,
} from "lucide-react";

const AdminDashboard = () => {
  const { users, alerts, getDashboardStats } = useAdminData();
  const statsFromContext = getDashboardStats();

  const [timeRange, setTimeRange] = useState("Last 7 Days");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // 🔹 System Health Logic
  const systemHealth = useMemo(() => {
    const highRiskUsers = users.filter((u) => u.riskScore > 85).length;
    const totalUsers = users.length || 1; // prevent divide by zero
    const escalations = alerts.escalationsToday || 0;

    if (highRiskUsers / totalUsers > 0.15 || escalations > 10) {
      return {
        status: "High Alert",
        color: "text-rose-600",
        bg: "bg-rose-50",
        border: "border-rose-200",
        dot: "bg-rose-600",
        glow: "shadow-sm",
        description: "Immediate clinical review required.",
      };
    }

    if (highRiskUsers / totalUsers > 0.05) {
      return {
        status: "Elevated Risk",
        color: "text-amber-600",
        bg: "bg-amber-50",
        border: "border-amber-200",
        dot: "bg-amber-600",
        glow: "shadow-sm",
        description: "Stress markers trending above baseline.",
      };
    }

    return {
      status: "Stable",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      dot: "bg-emerald-600",
      glow: "shadow-sm",
      description: "System within safe parameters.",
    };
  }, [users, alerts]);

  // 🔹 Real chart data from users
  const trendData = users.map((u) => ({
    day: u.name,
    value: u.riskScore,
  }));

  // 🔹 Risk Distribution Calculation
  const distributionData = (() => {
    const counts = users.reduce((acc, user) => {
      const level = user.riskLevel;
      acc[level] = (acc[level] || 0) + 1;
      return acc;
    }, {});

    const total = users.length || 1;

    return [
      {
        name: "Low Risk",
        value: Math.round(((counts["Low"] || 0) / total) * 100),
        color: "#10b981",
      },
      {
        name: "Medium Risk",
        value: Math.round(((counts["Medium"] || 0) / total) * 100),
        color: "#f59e0b",
      },
      {
        name: "High Risk",
        value: Math.round(((counts["High"] || 0) / total) * 100),
        color: "#ef4444",
      },
    ];
  })();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
        <LoadingState message="Initializing monitoring dashboard..." />
      </div>
    );
  }

  return (
    <div className="min-h-full bg-transparent text-slate-900 font-sans selection:bg-indigo-100">
      <main className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-12 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
              Clinical <span className="text-blue-600">Overview</span>
            </h1>
            <p className="text-slate-500 text-lg font-medium">
              Real-time monitoring and predictive risk analytics.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Active"
            value={statsFromContext.totalUsers}
            icon={Users}
            variant="light"
          />
          <StatCard
            title="Risk Cases"
            value={statsFromContext.highRiskCount}
            icon={AlertCircle}
            variant="light"
          />
          <StatCard
            title="Average Score"
            value={statsFromContext.avgScore}
            icon={Shield}
            variant="light"
          />
          <StatCard
            title="Escalations"
            value={alerts.escalationsToday}
            icon={AlertCircle}
            variant="light"
          />
        </div>

        {/* Critical Alerts */}
        <div className="rounded-3xl overflow-hidden shadow-sm border border-slate-200">
          <CriticalAlerts data={alerts} variant="light" />
        </div>

        {/* Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 min-w-0 h-[450px]">
            <RiskTrendChart data={trendData} variant="light" />
          </div>
          <div className="lg:col-span-1 min-w-0 h-[450px]">
            <RiskDistributionCard data={distributionData} variant="light" />
          </div>
        </div>

        {/* Risk Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <RiskTable data={users} variant="light" />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
