import React, { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

/**
 * CreateSessionModal Component
 * Handles scheduling of new therapy sessions with dynamic participant and therapist assignments.
 */
const CreateSessionModal = ({
  isOpen,
  onClose,
  refreshSessions,
  prefilledEmployee = null,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    session_type: "INDIVIDUAL",
    target_id: "", // profile_id or team_id
    scheduled_at: "",
    therapist_id: "",
    description: "",
  });

  const [employees, setEmployees] = useState([]);
  const [teams, setTeams] = useState([]);
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchExternalData();
      if (prefilledEmployee) {
        setFormData({
          title: "High-Risk Intervention Session",
          session_type: "INDIVIDUAL",
          target_id: prefilledEmployee.id,
          scheduled_at: "",
          therapist_id: "",
          description: "",
        });
      } else {
        resetForm();
      }
    }
  }, [isOpen, prefilledEmployee]);

  const fetchExternalData = async () => {
    setFormLoading(true);
    try {
      const [
        { data: profilesData },
        { data: teamsData },
        { data: therapistsData },
      ] = await Promise.all([
        supabase.from("profiles").select("id, full_name").order("full_name"),
        supabase.from("teams").select("id, name").order("name"),
        supabase.from("therapists").select("id, name").order("name"),
      ]);

      setEmployees(profilesData || []);
      setTeams(teamsData || []);
      setTherapists(therapistsData || []);
    } catch (error) {
      console.error("Error fetching modal data:", error);
    } finally {
      setFormLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      session_type: "INDIVIDUAL",
      target_id: "",
      scheduled_at: "",
      therapist_id: "",
      description: "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const {
        title,
        description,
        session_type,
        scheduled_at,
        target_id,
        therapist_id,
      } = formData;

      // Step 1 — Insert Session
      const { data: sessionData, error: sessionError } = await supabase
        .from("sessions")
        .insert([
          {
            title,
            description,
            session_type,
            scheduled_at,
            status: "SCHEDULED",
          },
        ])
        .select()
        .single();

      if (sessionError) throw sessionError;
      const sessionId = sessionData.id;

      // Step 2 — Insert Participants
      if (session_type === "INDIVIDUAL") {
        await supabase
          .from("session_participants")
          .insert([{ session_id: sessionId, employee_id: target_id }]);
      } else if (session_type === "TEAM") {
        await supabase
          .from("session_participants")
          .insert([{ session_id: sessionId, team_id: target_id }]);
      } else if (session_type === "ORGANIZATION") {
        const { data: allEmployees } = await supabase
          .from("profiles")
          .select("id");
        const participantRows = (allEmployees || []).map((emp) => ({
          session_id: sessionId,
          employee_id: emp.id,
        }));
        if (participantRows.length > 0) {
          await supabase.from("session_participants").insert(participantRows);
        }
      }

      // Step 3 — Insert Therapist Assignment
      const assignmentRow = {
        session_id: sessionId,
        therapist_id,
      };

      if (session_type === "INDIVIDUAL") {
        assignmentRow.employee_id = target_id;
      }

      const { error: assignError } = await supabase
        .from("therapist_assignments")
        .insert([assignmentRow]);
      if (assignError) throw assignError;

      // Step 4: Cleanup
      refreshSessions();
      onClose();
    } catch (error) {
      console.error("Error creating session:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50 backdrop-blur-[2px] p-4">
      <div className="bg-white w-full max-w-lg rounded-xl p-6 shadow-xl border border-slate-200 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-extrabold text-slate-900">
            Schedule New Session
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 1️⃣ Title */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              Session Title
            </label>
            <input
              required
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all font-medium"
              placeholder="e.g., Weekly Counseling"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* 2️⃣ Session Type */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                Session Type
              </label>
              <select
                disabled={prefilledEmployee !== null}
                name="session_type"
                value={formData.session_type}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                <option value="INDIVIDUAL">INDIVIDUAL</option>
                <option value="TEAM">TEAM</option>
                <option value="ORGANIZATION">ORGANIZATION</option>
              </select>
            </div>

            {/* 3️⃣ Target (Dynamic) */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                {formData.session_type === "ORGANIZATION"
                  ? "Scope"
                  : "Participant Target"}
              </label>
              {formData.session_type === "INDIVIDUAL" ? (
                <select
                  required
                  disabled={prefilledEmployee !== null}
                  name="target_id"
                  value={formData.target_id}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.full_name}
                    </option>
                  ))}
                </select>
              ) : formData.session_type === "TEAM" ? (
                <select
                  required
                  name="target_id"
                  value={formData.target_id}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all font-medium"
                >
                  <option value="">Select Team</option>
                  {teams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-500 font-medium">
                  Entire Organization
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* 4️⃣ Date & Time */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                Date & Time
              </label>
              <input
                required
                type="datetime-local"
                name="scheduled_at"
                value={formData.scheduled_at}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all font-medium"
              />
            </div>

            {/* 5️⃣ Therapist Dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                Therapist
              </label>
              <select
                required
                name="therapist_id"
                value={formData.therapist_id}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all font-medium"
              >
                <option value="">Select Therapist</option>
                {therapists.map((th) => (
                  <option key={th.id} value={th.id}>
                    {th.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 6️⃣ Description */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all resize-none font-medium"
              placeholder="Session agenda or notes..."
            />
          </div>

          {/* 7️⃣ Submit button */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors"
            >
              Cancel
            </button>
            <button
              disabled={loading || formLoading}
              type="submit"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800/50 disabled:text-slate-400 text-white text-sm font-bold rounded-lg transition-all shadow-lg shadow-blue-600/20 active:scale-95 flex items-center gap-2"
            >
              {loading && (
                <div className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              )}
              {loading ? "Scheduling..." : "Create Session"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSessionModal;
