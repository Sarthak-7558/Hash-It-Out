import React from "react";

const SessionsTable = ({ sessions, onRefresh, onComplete, onCancel }) => {
  if (!sessions || sessions.length === 0) {
    return (
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-10 text-center">
        <p className="text-slate-400">No sessions scheduled.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-slate-800/50 border border-slate-700/50 rounded-xl">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-900/50 text-slate-400 uppercase text-[10px] font-bold tracking-widest border-b border-slate-700/50">
          <tr>
            <th className="px-6 py-4">Session Date</th>
            <th className="px-6 py-4">Therapist</th>
            <th className="px-6 py-4">Participants</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/50">
          {sessions.map((session) => (
            <tr
              key={session.id}
              className="hover:bg-slate-700/30 transition-colors"
            >
              <td className="px-6 py-4 whitespace-nowrap">
                {new Date(session.scheduled_at).toLocaleString()}
              </td>
              <td className="px-6 py-4">
                {session.therapist_assignments?.[0]?.therapists?.name ||
                  "Unassigned"}
              </td>
              <td className="px-6 py-4 text-slate-200">
                {(() => {
                  const participant = session.session_participants?.[0];
                  let targetName = "—";

                  if (session.session_type === "ORGANIZATION") {
                    targetName = "Entire Organization";
                  } else if (session.session_type === "TEAM") {
                    targetName = participant?.teams?.name
                      ? `${participant.teams.name} Team`
                      : "—";
                  } else if (participant?.profiles?.full_name) {
                    targetName = participant.profiles.full_name;
                  } else if (participant?.teams?.name) {
                    targetName = participant.teams.name;
                  }

                  return targetName;
                })()}
              </td>
              <td className="px-6 py-4">
                <span
                  className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    session.status === "SCHEDULED"
                      ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      : session.status === "COMPLETED"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                  }`}
                >
                  {session.status}
                </span>
              </td>
              <td className="px-6 py-4 text-right space-x-3">
                {session.status === "SCHEDULED" && (
                  <>
                    <button
                      onClick={() => onComplete(session.id)}
                      className="text-emerald-400 hover:text-emerald-300 text-xs font-bold transition-colors"
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => onCancel(session.id)}
                      className="text-rose-400 hover:text-rose-300 text-xs font-bold transition-colors"
                    >
                      Cancel
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SessionsTable;
