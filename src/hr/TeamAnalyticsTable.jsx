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

      const highRiskMembers = members.filter(
        (p) => (p.wellbeing_scores?.[0]?.composite_score ?? 0) > 70,
      ).length;

      const totalScore = members.reduce((sum, p) => {
        const score = p.wellbeing_scores?.[0]?.composite_score ?? 0;
        return sum + score;
      }, 0);

      const avgScore =
        memberCount > 0 ? Math.round(totalScore / memberCount) : 0;

      let severity = {
        label: "Stable",
        color: "text-emerald-600",
        bg: "bg-emerald-50",
        border: "border-emerald-100",
      };
      if (avgScore > 70) {
        severity = {
          label: "Critical",
          color: "text-rose-600",
          bg: "bg-rose-50",
          border: "border-rose-100",
        };
      } else if (avgScore >= 40) {
        severity = {
          label: "Elevated",
          color: "text-amber-600",
          bg: "bg-amber-50",
          border: "border-amber-100",
        };
      }

      return {
        ...team,
        memberCount,
        avgScore,
        highRiskMembers,
        severity,
      };
    });
  }, [teams, rawProfiles]);

  if (!teams.length) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center text-slate-500 italic shadow-sm">
        No teams registered in the organization.
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/50">
              <th className="py-4 px-6 text-xs font-black text-slate-500 uppercase tracking-widest">
                Team Name
              </th>
              <th className="py-4 px-6 text-xs font-black text-slate-500 uppercase tracking-widest text-center">
                Members
              </th>
              <th className="py-4 px-6 text-xs font-black text-slate-500 uppercase tracking-widest text-center">
                Avg Burnout
              </th>
              <th className="py-4 px-6 text-xs font-black text-slate-500 uppercase tracking-widest text-center">
                High Risk Members
              </th>
              <th className="py-4 px-6 text-xs font-black text-slate-500 uppercase tracking-widest text-right">
                Severity
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {tableData.map((team) => (
              <tr
                key={team.id}
                className="group hover:bg-slate-800/40 transition-colors duration-200 cursor-pointer"
              >
                <td className="py-4 px-6">
                  <span className="font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {team.name}
                  </span>
                </td>
                <td className="py-4 px-6 text-center">
                  <span className="text-slate-400 font-bold">
                    {team.memberCount}
                  </span>
                </td>
                <td className="py-4 px-6 text-center">
                  <span
                    className={`font-mono font-black ${
                      team.avgScore > 70
                        ? "text-rose-500"
                        : team.avgScore >= 40
                          ? "text-amber-500"
                          : "text-emerald-500"
                    }`}
                  >
                    {team.avgScore}
                  </span>
                </td>
                <td className="py-4 px-6 text-center">
                  <span
                    className={`font-bold ${
                      team.highRiskMembers > 0
                        ? "text-rose-500"
                        : "text-slate-500"
                    }`}
                  >
                    {team.highRiskMembers}
                  </span>
                </td>
                <td className="py-4 px-6 text-right">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                      team.avgScore > 70
                        ? "bg-rose-500/10 text-rose-500 border-rose-500/20"
                        : team.avgScore >= 40
                          ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                          : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                    }`}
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
