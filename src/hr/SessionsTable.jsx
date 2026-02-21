import React from "react";

const SessionsTable = ({ sessions, onRefresh, onComplete, onCancel }) => {
  if (!sessions || sessions.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center shadow-sm">
        <p className="text-slate-400 font-medium italic">
          No sessions scheduled.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-widest border-b border-slate-200">
          <tr>
            <th className="px-6 py-4">Session Date</th>
            <th className="px-6 py-4">Therapist</th>
            <th className="px-6 py-4">Participants</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {sessions.map((session) => (
            <tr
              key={session.id}
              className="hover:bg-[#F8FAFC] transition-colors"
            >
              <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-600">
                {new Date(session.scheduled_at).toLocaleString()}
              </td>
              <td className="px-6 py-4 font-bold text-slate-700">
                {session.therapist_assignments?.[0]?.therapists?.name ||
                  "Unassigned"}
              </td>
              <td className="px-6 py-4 text-slate-900 font-extrabold">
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
                  className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                    session.status === "SCHEDULED"
                      ? "bg-blue-50 text-blue-700 border-blue-100"
                      : session.status === "COMPLETED"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                        : "bg-rose-50 text-rose-700 border-rose-100"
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
                      className="text-emerald-600 hover:text-emerald-800 text-xs font-bold transition-colors"
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => onCancel(session.id)}
                      className="text-rose-600 hover:text-rose-800 text-xs font-bold transition-colors"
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
