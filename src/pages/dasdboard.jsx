import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { useUser } from "@clerk/clerk-react";


const scoreData = {
  "1 Day": [
    { time: "6am", score: 72 }, { time: "9am", score: 78 }, { time: "12pm", score: 65 },
    { time: "3pm", score: 80 }, { time: "6pm", score: 74 }, { time: "9pm", score: 82 },
  ],
  "1 Week": [
    { time: "Mon", score: 68 }, { time: "Tue", score: 82 }, { time: "Wed", score: 59 },
    { time: "Thu", score: 91 }, { time: "Fri", score: 74 }, { time: "Sat", score: 88 },
    { time: "Sun", score: 97 },
  ],
  "1 Month": [
    { time: "W1", score: 62 }, { time: "W2", score: 75 }, { time: "W3", score: 83 },
    { time: "W4", score: 71 }, { time: "W5", score: 90 },
  ],
  "1 Year": [
    { time: "Jan", score: 55 }, { time: "Feb", score: 63 }, { time: "Mar", score: 70 },
    { time: "Apr", score: 68 }, { time: "May", score: 79 }, { time: "Jun", score: 85 },
    { time: "Jul", score: 77 }, { time: "Aug", score: 90 }, { time: "Sep", score: 87 },
    { time: "Oct", score: 93 }, { time: "Nov", score: 88 }, { time: "Dec", score: 97 },
  ],
  "All Time": [
    { time: "2021", score: 48 }, { time: "2022", score: 61 }, { time: "2023", score: 75 },
    { time: "2024", score: 89 }, { time: "2025", score: 97 },
  ],
};

const sleepData = [
  { day: "M", hours: 6.5, active: false },
  { day: "T", hours: 7.2, active: false },
  { day: "W", hours: 5.8, active: false },
  { day: "T", hours: 8.1, active: false },
  { day: "F", hours: 7.5, active: true },
  { day: "S", hours: 9.0, active: false },
  { day: "S", hours: 8.2, active: false },
];

const calendarDots = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  filled: Math.random() > 0.3,
  highlight: Math.random() > 0.75,
}));

// Circular progress SVG
function DonutChart({ value, max, color, label, size = 100 }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const filled = (value / max) * circ;
  const gap = circ - filled;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#F1F5F9" strokeWidth="10" />
      <circle
        cx="50" cy="50" r={r} fill="none"
        stroke={color} strokeWidth="10"
        strokeDasharray={`${filled} ${gap}`}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
      <text x="50" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E293B" fontFamily="Inter, sans-serif">
        {value}
      </text>
      <text x="50" y="60" textAnchor="middle" fontSize="8" fill="#94A3B8" fontFamily="Inter, sans-serif">
        {label}
      </text>
    </svg>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "#FFFFFF", color: "#1E293B", borderRadius: 12,
        padding: "10px 16px", fontSize: 13, fontFamily: "Inter, sans-serif",
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        border: "1px solid #E2E8F0",
      }}>
        <div style={{ color: "#94A3B8", marginBottom: 2, fontWeight: 500 }}>{label}</div>
        <div style={{ fontWeight: 800, fontSize: 15, color: "#6366F1" }}>{payload[0].value}%</div>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const { user, isLoaded } = useUser();
  const [activeRange, setActiveRange] = useState("1 Week");
  const ranges = ["1 Day", "1 Week", "1 Month", "1 Year", "All Time"];

  const currentData = scoreData[activeRange];
  const latestScore = currentData[currentData.length - 1].score;

  return (
    <div
      style={{
        background: "#F8FAFC",
        minHeight: "100%",
        padding: "32px",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        color: "#1E293B",
      }}
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#0F172A", margin: 0, letterSpacing: "-0.025em" }}>
            Overview
          </h1>
          <p style={{ fontSize: 14, color: "#64748B", marginTop: 4, fontWeight: 500 }}>
            Systems are performing within optimal parameters.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
          }}>
            <svg
              style={{ position: "absolute", left: 16, color: "#94A3B8" }}
              width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search data..."
              style={{
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "14px",
                padding: "12px 16px 12px 44px",
                fontSize: 14,
                outline: "none",
                width: "280px",
                boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                color: "#1E293B"
              }}
            />
          </div>
          <button style={{
            width: 44, height: 44, borderRadius: "14px",
            background: "#FFFFFF", border: "1px solid #E2E8F0",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "#64748B", boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24, marginBottom: 24 }}>
        {/* Analytics Card */}
        <div style={{
          background: "#FFFFFF", borderRadius: 24, padding: "32px",
          border: "1px solid #E2E8F0",
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
                Success Rate
              </h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontSize: 42, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.05em" }}>{latestScore}.24%</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#10B981", background: "#ECFDF5", padding: "4px 10px", borderRadius: "100px" }}>+2.4%</span>
              </div>
            </div>

            <div style={{ display: "flex", background: "#F1F5F9", padding: "4px", borderRadius: "12px" }}>
              {ranges.slice(0, 3).map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRange(r)}
                  style={{
                    padding: "8px 16px", borderRadius: "8px", border: "none", cursor: "pointer",
                    fontSize: 12, fontWeight: 600,
                    background: activeRange === r ? "#FFFFFF" : "transparent",
                    color: activeRange === r ? "#0F172A" : "#64748B",
                    boxShadow: activeRange === r ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                    transition: "all 0.2s",
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div style={{ height: 260, width: "100%", marginTop: 20 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} dy={10} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#6366F1"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorScore)"
                  activeDot={{ r: 6, strokeWidth: 0, fill: "#4F46E5" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Load Card */}
        <div style={{
          background: "#FFFFFF", borderRadius: 24, padding: "32px",
          border: "1px solid #E2E8F0",
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
          display: "flex", flexDirection: "column",
        }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 24 }}>
            System Efficiency
          </h3>

          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <DonutChart value={84} max={100} color="#6366F1" label="Efficiency" size={180} />
          </div>

          <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { label: "Computational Load", color: "#6366F1", val: 84 },
              { label: "Network Latency", color: "#94A3B8", val: 12 },
              { label: "Other", color: "#E2E8F0", val: 4 },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between items-center mb-2">
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#475569" }}>{item.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{item.val}%</span>
                </div>
                <div style={{ height: 6, width: "100%", background: "#F1F5F9", borderRadius: 10 }}>
                  <div style={{ height: "100%", width: `${item.val}%`, background: item.color, borderRadius: 10 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        {[
          { title: "Active Users", value: "2.4k", change: "+12%", color: "#6366F1" },
          { title: "Memory Usage", value: "4.2gb", change: "Optimal", color: "#10B981" },
          { title: "Down Time", value: "12m", change: "-4m", color: "#F59E0B" },
          { title: "Server Load", value: "64%", change: "Stable", color: "#6366F1" },
        ].map((stat, i) => (
          <div key={i} style={{
            background: "#FFFFFF", borderRadius: 24, padding: "24px",
            border: "1px solid #E2E8F0",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
          }}>
            <h4 style={{ fontSize: 13, fontWeight: 600, color: "#64748B", marginBottom: 12 }}>{stat.title}</h4>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#0F172A" }}>{stat.value}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: stat.color, marginTop: 4 }}>{stat.change}</div>
          </div>
        ))}
      </div>
    </div>
  );
}