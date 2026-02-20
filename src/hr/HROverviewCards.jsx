import React from "react";

/**
 * HROverviewCards Component
 * Renders three metric cards for the HR Dashboard.
 *
 * @param {number} organizationBurnoutIndex - Average burnout score for the org
 * @param {number} totalTeams - Total number of teams
 * @param {number} totalEmployees - Total number of employees
 */
const HROverviewCards = ({
  organizationBurnoutIndex = 0,
  totalTeams = 0,
  totalEmployees = 0,
}) => {
  const metrics = [
    {
      label: "Organization Burnout Index",
      value: organizationBurnoutIndex,
      badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
      accentColor: "text-indigo-500",
      description: "Average collective distress level",
    },
    {
      label: "Total Teams",
      value: totalTeams,
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      accentColor: "text-emerald-500",
      description: "Active departments & squads",
    },
    {
      label: "Total Employees",
      value: totalEmployees,
      badgeColor: "bg-sky-500/10 text-sky-400 border-sky-500/20",
      accentColor: "text-sky-500",
      description: "Monitored users in organization",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {metrics.map((item, index) => (
        <div
          key={index}
          className="group relative bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl hover:border-slate-700 transition-all duration-300"
        >
          {/* Top Badge */}
          <div className="flex justify-between items-start mb-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${item.badgeColor}`}
            >
              {item.label}
            </span>
          </div>

          {/* Numeric Value */}
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black text-white tracking-tighter">
              {item.value}
            </span>
            {item.label.includes("Index") && (
              <span className="text-slate-500 text-lg font-bold">/100</span>
            )}
          </div>

          {/* Description */}
          <p className="text-slate-500 text-sm mt-4 font-medium">
            {item.description}
          </p>

          {/* Subtle Accent Glow */}
          <div
            className={`absolute -bottom-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-${item.accentColor.split("-")[1]}-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
          />
        </div>
      ))}
    </div>
  );
};

export default HROverviewCards;
