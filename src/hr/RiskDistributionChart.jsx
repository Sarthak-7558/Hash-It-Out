import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

/**
 * RiskDistributionChart Component
 * Renders a BarChart showing the distribution of employee risk levels.
 *
 * @param {Object} data - Format: { Stable: number, Moderate: number, High: number }
 */
export default function RiskDistributionChart({
  data = { Stable: 0, Moderate: 0, High: 0 },
}) {
  // Transform object data into array format for Recharts
  const chartData = useMemo(
    () => [
      { name: "Stable", value: data.Stable || 0, color: "#10b981" }, // Emerald
      { name: "Moderate", value: data.Moderate || 0, color: "#eab308" }, // Yellow/Amber
      { name: "High", value: data.High || 0, color: "#ef4444" }, // Red
    ],
    [data],
  );

  // Custom tooltips with dark theme styling
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl shadow-2xl backdrop-blur-md">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-wider mb-1 px-1">
            {payload[0].payload.name} Severity
          </p>
          <p className="text-white text-xl font-black leading-none px-1">
            {payload[0].value}{" "}
            <span className="text-[11px] text-slate-500 font-bold uppercase tracking-tighter">
              Users
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[300px] w-full bg-slate-900/50 rounded-2xl border border-slate-800/60 p-4 transition-all hover:bg-slate-900/80 shadow-inner">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 20, left: -25, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#1e293b"
            opacity={0.5}
          />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 10, fontWeight: 600 }}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "#1e293b", opacity: 0.4 }}
          />
          <Bar
            dataKey="value"
            radius={[8, 8, 8, 8]}
            barSize={40}
            animationDuration={1500}
            animationEasing="ease-out"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.color}
                className="hover:opacity-80 transition-opacity cursor-pointer shadow-lg"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
