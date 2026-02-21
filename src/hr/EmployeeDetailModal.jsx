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
      color: "text-emerald-600",
    },
    {
      label: "Stress",
      value: score.stress_avg || 0,
      icon: Zap,
      color: "text-rose-600",
    },
    {
      label: "Sleep",
      value: score.sleep_avg || 0,
      icon: Moon,
      color: "text-blue-600",
    },
    {
      label: "Sentiment",
      value: score.sentiment_avg || 0,
      icon: Activity,
      color: "text-slate-600",
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white border border-slate-200 w-full max-w-lg rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-start">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              {employee.full_name}
            </h2>
            <p className="text-slate-500 text-sm font-bold">
              {employee.teamName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Risk Score Pill */}
          <div className="flex flex-col items-start bg-slate-50 rounded-xl border border-slate-100 p-4">
            <div className="w-full flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-widest text-[10px]">
                Current Risk Score
              </span>
              <div className="flex items-baseline gap-1">
                <span
                  className={`text-4xl font-black ${employee.score > 70 ? "text-rose-600" : "text-emerald-600"}`}
                >
                  {employee.score}
                </span>
                <span className="text-slate-400 font-bold text-xs uppercase">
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
                className="p-4 bg-white border border-slate-100 rounded-xl flex items-center gap-4"
              >
                <div
                  className={`p-2 rounded-lg bg-slate-50 border border-slate-100 ${m.color}`}
                >
                  <m.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {m.label}
                  </p>
                  <p className="text-lg font-extrabold text-slate-900 leading-tight">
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
                    stroke="#E5E7EB"
                    opacity={0.8}
                  />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94A3B8", fontSize: 10, fontWeight: 700 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #E2E8F0",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    itemStyle={{
                      color: "#0F172A",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="val"
                    stroke={employee.score > 70 ? "#EF4444" : "#2563EB"}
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
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-bold transition-all shadow-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetailModal;
