import React, { useState, useMemo } from "react";
import { Search, Filter, Eye } from "lucide-react";

/**
 * HREmployeeTable Component
 * Searchable table for individual employee risk monitoring.
 */
const HREmployeeTable = ({ employees = [], teams = [], onViewDetails }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [highRiskOnly, setHighRiskOnly] = useState(false);

  const teamMap = useMemo(() => {
    return teams.reduce((acc, team) => {
      acc[team.id] = team.name;
      return acc;
    }, {});
  }, [teams]);

  const filteredEmployees = useMemo(() => {
    return employees
      .filter((emp) => {
        const matchesSearch = emp.full_name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        const score = emp.wellbeing_scores?.[0]?.composite_score ?? 0;
        const matchesRisk = highRiskOnly ? score > 70 : true;
        return matchesSearch && matchesRisk;
      })
      .map((emp) => {
        const score = emp.wellbeing_scores?.[0]?.composite_score ?? 0;
        let riskLevel = "Stable";
        let colorClass = "text-emerald-700 bg-emerald-50 border-emerald-100";

        if (score > 70) {
          riskLevel = "High";
          colorClass = "text-rose-700 bg-rose-50 border-rose-100";
        } else if (score >= 40) {
          riskLevel = "Medium";
          colorClass = "text-amber-700 bg-amber-50 border-amber-100";
        }

        return {
          ...emp,
          score,
          riskLevel,
          colorClass,
          teamName: teamMap[emp.team_id] || "Unknown Team",
        };
      });
  }, [employees, searchTerm, highRiskOnly, teamMap]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* Table Header / Controls */}
      <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search employee name..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => setHighRiskOnly(!highRiskOnly)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all border ${
            highRiskOnly
              ? "bg-rose-50 border-rose-200 text-rose-700"
              : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
          }`}
        >
          <Filter className="w-4 h-4" />
          High Risk Only
        </button>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-widest">
                Name
              </th>
              <th className="py-4 px-6 text-xs font-black text-slate-500 uppercase tracking-widest">
                Team
              </th>
              <th className="py-4 px-6 text-xs font-black text-slate-500 uppercase tracking-widest text-center">
                Risk Score
              </th>
              <th className="py-4 px-6 text-xs font-black text-slate-500 uppercase tracking-widest text-center">
                Level
              </th>
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp) => (
                <tr
                  key={emp.id}
                  className="group hover:bg-[#F8FAFC] transition-colors duration-200"
                >
                  <td className="py-4 px-6">
                    <span className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {emp.full_name}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-500 font-medium">
                    {emp.teamName}
                  </td>
                  <td className="py-4 px-6 text-center font-mono font-bold text-slate-600">
                    {emp.score}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${emp.colorClass}`}
                    >
                      {emp.riskLevel}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => onViewDetails && onViewDetails(emp)}
                      className="p-2 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg transition-all transform hover:scale-110"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="py-12 text-center text-slate-600 font-bold italic"
                >
                  {searchTerm || highRiskOnly
                    ? "No employees matched your filters."
                    : "No employee data available."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HREmployeeTable;
