import React from "react";
import { useUser } from "@clerk/clerk-react";
import { HRDataProvider, useHRData } from "./HRDataContext";
import HROverviewCards from "./HROverviewCards";
import TeamAnalyticsTable from "./TeamAnalyticsTable";
import RiskDistributionChart from "./RiskDistributionChart";
import HRTrendChart from "./HRTrendChart";
import HRInsightCard from "./HRInsightCard";

export default function HRDashboard() {
  return (
    <HRDataProvider>
      <HRDashboardContent />
    </HRDataProvider>
  );
}

function HRDashboardContent() {
  const { user } = useUser();
  const {
    loading,
    organizationBurnoutIndex,
    totalTeams,
    totalEmployees,
    highRiskTeamsCount,
    teams,
    riskDistribution,
    trendData,
    rawProfiles,
  } = useHRData();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-6 text-slate-900">
        <div className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-slate-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m0 0v2m0-2h2m-2 0H10m11 3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <p className="text-slate-400 font-medium tracking-tight text-lg">
          Identity verification required
        </p>
        <p className="text-slate-600 text-sm max-w-xs text-center leading-relaxed">
          Please authenticate with your corporate credentials to access the
          wellbeing portal.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-6 text-slate-900">
        <div className="w-12 h-12 border-4 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin"></div>
        <p className="text-indigo-400 font-medium animate-pulse tracking-wide italic">
          Aggregating organizational insights...
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-100">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-slate-900">
            Corporate <span className="text-indigo-500">Wellbeing</span>{" "}
            Dashboard
          </h1>
          <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-2xl">
            High-level organizational mental health analytics and risk
            trajectory monitoring.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="px-5 py-2 bg-white text-slate-400 border border-slate-200 rounded-full text-xs font-bold uppercase tracking-[0.2em]">
            HR Authority Panel
          </span>
        </div>
      </header>

      {/* AI Insight Summary */}
      <HRInsightCard
        teams={teams}
        organizationBurnoutIndex={organizationBurnoutIndex}
        trendData={trendData}
      />

      {/* Overview Row */}
      <section>
        <HROverviewCards
          organizationBurnoutIndex={organizationBurnoutIndex}
          totalTeams={totalTeams}
          totalEmployees={totalEmployees}
        />
      </section>

      {/* Risk Distribution Section */}
      <section className="mt-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-slate-900">
            Risk Distribution
          </h3>
          <RiskDistributionChart data={riskDistribution} />
        </div>
      </section>

      {/* Team Analytics Section */}
      <section className="mt-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-slate-900">
            Team Analytics
          </h3>
          <TeamAnalyticsTable teams={teams} rawProfiles={rawProfiles} />
        </div>
      </section>

      {/* 7-Day Trend Section */}
      <section className="mt-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-slate-900">
            7-Day Burnout Trend
          </h3>
          <HRTrendChart data={trendData} />
        </div>
      </section>
    </div>
  );
}
