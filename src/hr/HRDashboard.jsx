import React from "react";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import { HRDataProvider, useHRData } from "./HRDataContext";
import HROverviewCards from "./HROverviewCards";
import TeamAnalyticsTable from "./TeamAnalyticsTable";
import RiskDistributionChart from "./RiskDistributionChart";
import HRTrendChart from "./HRTrendChart";
import HREmployeeTable from "./HREmployeeTable";
import EmployeeDetailModal from "./EmployeeDetailModal";
import CreateSessionModal from "./CreateSessionModal";
import { useState } from "react";

export default function HRDashboard() {
  return (
    <HRDataProvider>
      <HRDashboardContent />
    </HRDataProvider>
  );
}

function HRDashboardContent() {
  const { user } = useUser();
  const navigate = useNavigate();
  const {
    loading,
    organizationBurnoutIndex,
    totalTeams,
    totalEmployees,
    teams,
    riskDistribution,
    trendData,
    rawProfiles,
  } = useHRData();

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Intervention Modal State
  const [isInterventionModalOpen, setIsInterventionModalOpen] = useState(false);
  const [prefilledEmployee, setPrefilledEmployee] = useState(null);

  const handleViewDetails = (employee) => {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  };

  const handleRecommendIntervention = (employee) => {
    setPrefilledEmployee(employee);
    setIsModalOpen(false); // Close the detail modal
    setIsInterventionModalOpen(true); // Open the intervention modal
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-12 space-y-6 text-white bg-slate-900 border border-slate-800 rounded-xl">
        <div className="w-16 h-16 bg-slate-950 border border-slate-800 rounded-full flex items-center justify-center text-slate-500">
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
        <p className="text-white font-black tracking-tight text-xl">
          Identity verification required
        </p>
        <p className="text-slate-500 text-sm max-w-xs text-center leading-relaxed font-bold">
          Please authenticate with your corporate credentials to access the
          wellbeing portal.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-12 space-y-6 text-white bg-slate-950">
        <div className="w-10 h-10 border-4 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin"></div>
        <p className="text-indigo-500 font-black animate-pulse tracking-widest uppercase text-xs">
          Aggregating organizational insights...
        </p>
      </div>
    );
  }

  const highRiskEmployees = riskDistribution.High || 0;

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500/30">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2">
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-white tracking-tight">
              Corporate HR Dashboard
            </h1>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">
              Strategic organizational wellbeing & risk trajectory monitoring.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="px-4 py-1.5 bg-slate-900 text-slate-400 border border-slate-800 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
              HR Authority Panel
            </span>
            <button
              onClick={() => navigate("/app/hr-interventions")}
              className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-xs font-bold tracking-wide shadow-lg transition-all"
            >
              Manage Interventions
            </button>
          </div>
        </header>

        {/* 1️⃣ Executive Overview (Compact Cards Row) */}
        <section>
          <HROverviewCards
            organizationBurnoutIndex={organizationBurnoutIndex}
            totalTeams={totalTeams}
            totalEmployees={totalEmployees}
            highRiskEmployees={highRiskEmployees}
          />
        </section>

        {/* 2️⃣ Organizational Insights (2 Column Grid) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl transition-all hover:border-slate-700">
            <h3 className="text-[10px] font-black text-slate-500 mb-6 uppercase tracking-[0.2em] border-l-2 border-indigo-500 pl-3">
              Risk Distribution Chart
            </h3>
            <div className="h-[300px]">
              <RiskDistributionChart data={riskDistribution} />
            </div>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl transition-all hover:border-slate-700">
            <h3 className="text-[10px] font-black text-slate-500 mb-6 uppercase tracking-[0.2em] border-l-2 border-indigo-500 pl-3">
              7-Day Burnout Trend
            </h3>
            <div className="h-[300px]">
              <HRTrendChart data={trendData} />
            </div>
          </div>
        </section>

        {/* 3️⃣ Team Analytics Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] border-l-2 border-indigo-500 pl-3">
              Team Analytics
            </h3>
          </div>
          <TeamAnalyticsTable teams={teams} rawProfiles={rawProfiles} />
        </section>

        {/* 4️⃣ Employee Directory Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] border-l-2 border-indigo-500 pl-3">
              Employee Directory
            </h3>
          </div>
          <HREmployeeTable
            employees={rawProfiles}
            teams={teams}
            onViewDetails={handleViewDetails}
          />
        </section>

        {/* Drill-down Modal */}
        <EmployeeDetailModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          employee={selectedEmployee}
          onRecommend={handleRecommendIntervention}
        />

        <CreateSessionModal
          isOpen={isInterventionModalOpen}
          onClose={() => {
            setIsInterventionModalOpen(false);
            setPrefilledEmployee(null);
          }}
          refreshSessions={() => {
            // In HRDashboard, this might not have a direct refreshSessions
            // but we call it to satisfy the prop and future-proof.
          }}
          prefilledEmployee={prefilledEmployee}
        />
      </main>
    </div>
  );
}
