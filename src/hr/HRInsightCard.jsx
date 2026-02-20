import React, { useMemo } from "react";

/**
 * HRInsightCard Component
 * Generates automated insights based on organization-wide burnout data.
 *
 * @param {Array} teams - Array of team objects with burnoutIndex
 * @param {number} organizationBurnoutIndex - Aggregate burnout score
 * @param {Array} trendData - Historical trend data [{ date, avgRisk }]
 */
const HRInsightCard = ({
  teams = [],
  organizationBurnoutIndex = 0,
  trendData = [],
}) => {
  const insights = useMemo(() => {
    const list = [];

    // 1. Highest Burnout Team
    if (teams.length > 0) {
      const highestTeam = [...teams].sort(
        (a, b) => b.burnoutIndex - a.burnoutIndex,
      )[0];
      if (highestTeam && highestTeam.burnoutIndex > 0) {
        list.push({
          text: `${highestTeam.name} currently has the highest burnout index (${highestTeam.burnoutIndex}).`,
          color:
            highestTeam.burnoutIndex > 70
              ? "text-rose-400"
              : highestTeam.burnoutIndex >= 40
                ? "text-amber-400"
                : "text-emerald-400",
          icon: "🔥",
        });
      }
    }

    // 2. High Risk Teams Count
    const highRiskCount = teams.filter((t) => t.burnoutIndex > 70).length;
    if (highRiskCount > 0) {
      list.push({
        text: `${highRiskCount} ${highRiskCount === 1 ? "team falls" : "teams fall"} under the high-risk category.`,
        color: "text-rose-400 font-bold",
        icon: "⚠️",
      });
    }

    // 3. Trend Direction
    if (trendData.length >= 2) {
      const latest = trendData[trendData.length - 1].avgRisk;
      const previous = trendData[trendData.length - 2].avgRisk;
      let direction = "stable";
      let color = "text-emerald-400";
      let icon = "📊";

      if (latest > previous) {
        direction = "increasing";
        color = "text-rose-400";
        icon = "📈";
      } else if (latest < previous) {
        direction = "decreasing";
        color = "text-emerald-400";
        icon = "📉";
      }

      list.push({
        text: `Organization burnout trend is currently ${direction}.`,
        color: color,
        icon: icon,
      });
    }

    // Fallback if no specific insights generated
    if (list.length === 0) {
      list.push({
        text: "Operational health is within normal parameters. No critical anomalies detected.",
        color: "text-slate-300",
        icon: "✅",
      });
    }

    return list.slice(0, 3); // Max 3 insights
  }, [teams, trendData]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-700 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl transition-all duration-300 hover:border-slate-700/60">
      <div className="flex flex-col gap-1 mb-4">
        <div className="flex items-center gap-3">
          <span className="text-xl" role="img" aria-label="brain">
            🧠
          </span>
          <h3 className="text-lg font-bold text-white tracking-tight">
            AI Insight Summary
          </h3>
        </div>
        <div className="h-px w-full bg-slate-800/50 mt-2" />
      </div>

      <ul className="space-y-3">
        {insights.map((insight, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="text-sm mt-0.5 opacity-80 shrink-0">
              {insight.icon}
            </span>
            <p
              className={`text-sm leading-relaxed tracking-tight ${insight.color}`}
            >
              {insight.text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HRInsightCard;
