import React, { useMemo } from "react";

/**
 * TeamAnalyticsTable Component
 * Calculates and displays team-level metrics from raw profiles.
 *
 * @param {Array} teams - Array of team objects [{ id, name }]
 * @param {Array} rawProfiles - Array of profile objects with wellbeing_scores
 */
const TeamAnalyticsTable = ({ teams = [], rawProfiles = [] }) => {
  const tableData = useMemo(() => {
    return teams.map((team) => {
      const members = rawProfiles.filter((p) => p.team_id === team.id);
      const memberCount = members.length;

      const totalScore = members.reduce((sum, p) => {
        const score = p.wellbeing_scores?.[0]?.composite_score ?? 0;
        return sum + score;
      }, 0);

      const avgScore =
        memberCount > 0 ? Math.round(totalScore / memberCount) : 0;

      let severity = {
        label: "Stable",
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
      };
      if (avgScore > 70) {
        severity = {
          label: "High",
          color: "text-rose-500",
          bg: "bg-rose-500/10",
        };
      } else if (avgScore >= 40) {
        severity = {
          label: "Moderate",
          color: "text-amber-500",
          bg: "bg-amber-500/10",
        };
      }

      return {
        ...team,
        memberCount,
        avgScore,
        severity,
      };
    });
  }, [teams, rawProfiles]);

  if (!teams.length) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center text-slate-500 italic shadow-lg">
        No teams registered in the organization.
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/50">
              <th className="py-5 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest">
                Team Name
              </th>
              <th className="py-5 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">
                Members
              </th>
              <th className="py-5 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">
                Burnout Score
              </th>
              <th className="py-5 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">
                Severity
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {tableData.map((team) => (
              <tr
                key={team.id}
                className="group hover:bg-slate-800/30 transition-colors duration-200"
              >
                <td className="py-5 px-6">
                  <span className="font-semibold text-white tracking-tight group-hover:text-indigo-400 transition-colors">
                    {team.name}
                  </span>
                </td>
                <td className="py-5 px-6 text-center">
                  <span className="text-slate-300 font-medium">
                    {team.memberCount}
                  </span>
                </td>
                <td className="py-5 px-6 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xl font-mono font-bold text-white leading-none">
                      {team.avgScore}
                    </span>
                    <div className="w-16 h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          team.avgScore > 70
                            ? "bg-rose-500"
                            : team.avgScore >= 40
                              ? "bg-amber-500"
                              : "bg-emerald-500"
                        }`}
                        style={{ width: `${team.avgScore}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-5 px-6 text-right">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border border-current ${team.severity.bg} ${team.severity.color}`}
                  >
                    {team.severity.label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamAnalyticsTable;
