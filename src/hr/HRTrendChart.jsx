import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/**
 * HRTrendChart Component
 * Renders a line chart showing the average risk trend over time.
 *
 * @param {Array} data - Array of objects [{ date: string, avgRisk: number }]
 */
const HRTrendChart = ({ data = [] }) => {
  <div className="h-[300px] flex items-center justify-center bg-[#F8FAFC] rounded-2xl border border-slate-200">
    <p className="text-slate-400 font-medium italic tracking-tight">
      No historical data available
    </p>
  </div>;

  // Custom high-end tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-slate-200 p-3 rounded-xl shadow-lg">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">
            {new Date(payload[0].payload.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-slate-900 text-xl font-extrabold">
              {payload[0].value}
            </span>
            <span className="text-blue-600 text-[10px] font-bold uppercase">
              Avg Risk
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E5E7EB"
            opacity={0.8}
          />
          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 10, fontWeight: 700 }}
            dy={12}
            tickFormatter={(str) => {
              const d = new Date(str);
              return d.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              });
            }}
          />
          <YAxis
            domain={[0, 100]}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 10, fontWeight: 700 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="avgRisk"
            stroke="#2563EB" // Professional Blue
            strokeWidth={3}
            dot={{ r: 4, fill: "#2563EB", strokeWidth: 2, stroke: "#ffffff" }}
            activeDot={{
              r: 6,
              fill: "#ffffff",
              stroke: "#2563EB",
              strokeWidth: 3,
            }}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HRTrendChart;
