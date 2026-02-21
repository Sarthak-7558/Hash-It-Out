import React, { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import SessionsTable from "./SessionsTable";
import CreateSessionModal from "@/hr/CreateSessionModal";

/**
 * HR Intervention Management Dashboard
 * Manages therapy sessions and monitors high-risk employees.
 */
const InterventionsPage = () => {
  const [sessions, setSessions] = useState([]);
  const [stats, setStats] = useState({
    totalSessions: 0,
    upcomingSessions: 0,
    activeTherapists: 0,
    highRiskPending: 0,
  });
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // 1️⃣ Total Sessions
      const { count: totalSessions } = await supabase
        .from("sessions")
        .select("*", { count: "exact", head: true });

      // 2️⃣ Upcoming Sessions
      const { count: upcomingSessions } = await supabase
        .from("sessions")
        .select("*", { count: "exact", head: true })
        .eq("status", "SCHEDULED")
        .gt("scheduled_at", new Date().toISOString());

      // 3️⃣ Active Therapists
      const { data: activeAssignments } = await supabase
        .from("therapist_assignments")
        .select("therapist_id, sessions(status)")
        .eq("sessions.status", "SCHEDULED");

      const activeTherapists = new Set(
        activeAssignments?.map((a) => a.therapist_id),
      ).size;

      // 4️⃣ High Risk Pending
      const { data: highRiskEmployees } = await supabase
        .from("wellbeing_scores")
        .select("user_id, composite_score")
        .gt("composite_score", 70);

      const highRiskPending = highRiskEmployees?.length || 0;

      // 5️⃣ Sessions With Joins
      const { data: sessionsData } = await supabase
        .from("sessions")
        .select(
          `
          *,
          therapist_assignments(
            therapist_id,
            therapists(name)
          ),
          session_participants(
            employee_id,
            team_id,
            profiles(full_name),
            teams(name)
          )
        `,
        )
        .order("scheduled_at", { ascending: false });

      setStats({
        totalSessions: totalSessions || 0,
        upcomingSessions: upcomingSessions || 0,
        activeTherapists: activeTherapists || 0,
        highRiskPending: highRiskPending || 0,
      });
      setSessions(sessionsData || []);
    } catch (error) {
      console.error("Error fetching intervention data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (sessionId) => {
    await supabase
      .from("sessions")
      .update({ status: "COMPLETED" })
      .eq("id", sessionId);
    fetchData();
  };

  const handleCancel = async (sessionId) => {
    await supabase
      .from("sessions")
      .update({ status: "CANCELLED" })
      .eq("id", sessionId);
    fetchData();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-blue-600/10 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium animate-pulse">
            Loading intervention data...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header Column */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Intervention Management
            </h1>
            <p className="text-slate-500 text-sm font-medium">
              Manage therapy sessions and monitor high-risk employees
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                clipRule="evenodd"
              />
            </svg>
            Schedule Session
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard
            label="Total Sessions"
            value={stats.totalSessions}
            iconColor="text-blue-500"
          />
          <StatCard
            label="Upcoming Sessions"
            value={stats.upcomingSessions}
            iconColor="text-indigo-500"
          />
          <StatCard
            label="Active Therapists"
            value={stats.activeTherapists}
            iconColor="text-purple-500"
          />
          <StatCard
            label="High Risk Pending"
            value={stats.highRiskPending}
            iconColor="text-rose-500"
          />
        </div>

        {/* Sessions Table Container */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-4 w-1 bg-blue-600 rounded-full"></div>
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-500">
              Scheduled Interventions
            </h2>
          </div>
          <SessionsTable
            sessions={sessions}
            onRefresh={fetchData}
            onComplete={handleComplete}
            onCancel={handleCancel}
          />
        </div>

        <CreateSessionModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          refreshSessions={fetchData}
        />
      </div>
    </div>
  );
};

// Compact Stat Card Internal Component
const StatCard = ({ label, value, iconColor }) => (
  <div className="bg-white p-5 rounded-xl border border-slate-200 hover:border-blue-600/20 transition-all shadow-sm group">
    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-2 group-hover:text-slate-900 transition-colors">
      {label}
    </p>
    <p className={`text-2xl font-black tracking-tight ${iconColor}`}>{value}</p>
  </div>
);

export default InterventionsPage;
