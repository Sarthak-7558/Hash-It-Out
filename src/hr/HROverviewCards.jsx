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
  highRiskEmployees = 0,
}) => {
  const metrics = [
    {
      label: "Organization Burnout Index",
      value: organizationBurnoutIndex,
      description: "Average collective distress level",
      suffix: "/100",
    },
    {
      label: "Total Employees",
      value: totalEmployees,
      description: "Monitored users in organization",
    },
    {
      label: "Total Teams",
      value: totalTeams,
      description: "Active departments & squads",
    },
    {
      label: "High Risk Employees",
      value: highRiskEmployees,
      description: "Users requiring immediate attention",
      highlight: highRiskEmployees > 0,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((item, index) => (
        <div
          key={index}
          className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-blue-600/20 transition-all duration-300 group"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              {item.label}
            </span>
          </div>

          <div className="flex items-baseline gap-1">
            <span
              className={`text-3xl font-extrabold tracking-tight ${
                item.highlight ? "text-rose-600" : "text-slate-900"
              }`}
            >
              {item.value}
            </span>
            {item.suffix && (
              <span className="text-slate-400 text-sm font-bold">
                {item.suffix}
              </span>
            )}
          </div>

          <p className="text-slate-400 text-[10px] font-bold mt-2 uppercase tracking-tight">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default HROverviewCards;
