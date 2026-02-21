import React from "react";
import { X, Activity, Moon, Zap, Smile } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const EmployeeDetailModal = ({ isOpen, onClose, employee, onRecommend }) => {
  if (!isOpen || !employee) return null;

  const score = employee.wellbeing_scores?.[0] || {};
  const riskScore = score.composite_score || 0;

  // Mock trend data for individual employee
  const miniTrendData = [
    { day: "M", val: employee.score - 5 },
    { day: "T", val: employee.score + 2 },
    { day: "W", val: employee.score - 2 },
    { day: "T", val: employee.score + 5 },
    { day: "F", val: employee.score },
  ];

  const metrics = [
    {
      label: "Mood",
      value: score.mood_avg || 0,
      icon: Smile,
      color: "text-emerald-400",
    },
    {
      label: "Stress",
      value: score.stress_avg || 0,
      icon: Zap,
      color: "text-rose-400",
    },
    {
      label: "Sleep",
      value: score.sleep_avg || 0,
      icon: Moon,
      color: "text-indigo-400",
    },
    {
      label: "Sentiment",
      value: score.sentiment_avg || 0,
      icon: Activity,
      color: "text-sky-400",
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold text-white">
              {employee.full_name}
            </h2>
            <p className="text-slate-400 text-sm font-medium">
              {employee.teamName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Risk Score Pill */}
          <div className="flex flex-col items-start bg-slate-800/50 rounded-xl border border-slate-800 p-4">
            <div className="w-full flex items-center justify-between">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-wider text-[10px]">
                Current Risk Score
              </span>
              <div className="flex items-baseline gap-1">
                <span
                  className={`text-4xl font-black ${employee.score > 70 ? "text-rose-500" : "text-emerald-500"}`}
                >
                  {employee.score}
                </span>
                <span className="text-slate-600 font-bold text-xs uppercase">
                  /100
                </span>
              </div>
            </div>

            {/* Recommend Intervention Button - Placement as requested */}
            {riskScore > 70 && (
              <button
                onClick={() => onRecommend(employee)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm mt-4"
              >
                Recommend Intervention
              </button>
            )}
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl flex items-center gap-4"
              >
                <div
                  className={`p-2 rounded-lg bg-slate-900 border border-slate-800 ${m.color}`}
                >
                  <m.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    {m.label}
                  </p>
                  <p className="text-lg font-bold text-white leading-tight">
                    {m.value}%
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Mini Trend Chart */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">
              Individual Risk Trajectory (5-Day)
            </h3>
            <div className="h-[120px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={miniTrendData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#1e293b"
                    opacity={0.3}
                  />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#475569", fontSize: 10, fontWeight: 700 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      border: "1px solid #1e293b",
                      borderRadius: "8px",
                    }}
                    itemStyle={{
                      color: "#fff",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="val"
                    stroke={employee.score > 70 ? "#ef4444" : "#6366f1"}
                    strokeWidth={3}
                    dot={false}
                    animationDuration={1000}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-800/20 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-bold transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetailModal;
