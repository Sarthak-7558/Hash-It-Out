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
      <circle cx="50" cy="50" r={r} fill="none" stroke="#F0E6D8" strokeWidth="10" />
      <circle
        cx="50" cy="50" r={r} fill="none"
        stroke={color} strokeWidth="10"
        strokeDasharray={`${filled} ${gap}`}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
      <text x="50" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#3B1F0E" fontFamily="Georgia, serif">
        {value}
      </text>
      <text x="50" y="60" textAnchor="middle" fontSize="8" fill="#A08060" fontFamily="Georgia, serif">
        {label}
      </text>
    </svg>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "#3B1F0E", color: "#fff", borderRadius: 10,
        padding: "6px 12px", fontSize: 12, fontFamily: "Georgia, serif",
      }}>
        <div style={{ opacity: 0.7 }}>{label}</div>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{payload[0].value}%</div>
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
        background: "#F7F0E8",
        minHeight: "100%",
        padding: "28px 28px 28px 24px",
        fontFamily: "Georgia, 'Times New Roman', serif",
        overflowY: "auto",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#3B1F0E", margin: 0 }}>Welcome, {user?.fullName || user?.username || "User"} 👋</h1>
          <p style={{ fontSize: 13, color: "#A08060", margin: "2px 0 0" }}>
            Here's your performance overview
          </p>
        </div>
        {/* Search bar */}
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "#fff", borderRadius: 14, padding: "8px 14px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.07)", fontSize: 13,
            color: "#A08060", minWidth: 180,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C4783A" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            Search fraud co...
          </div>
          {/* Avatar cluster */}
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "linear-gradient(135deg, #C4783A, #8B4513)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 700, fontSize: 14,
          }}>S</div>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "#E8D5C0", display: "flex", alignItems: "center",
            justifyContent: "center", cursor: "pointer",
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A08060" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
        </div>
      </div>

      {/* Row 1: Main chart + Stress */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 200px", gap: 16, marginBottom: 16 }}>
        {/* Score Chart Card */}
        <div style={{
          background: "#fff", borderRadius: 20, padding: "20px 20px 12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
            <div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#3B1F0E", lineHeight: 1 }}>
                {latestScore}.245%
              </div>
              <div style={{ fontSize: 12, color: "#A08060", marginTop: 2 }}>Overall Score Index</div>
            </div>
            <div style={{
              background: "#3B1F0E", color: "#F7C97A", borderRadius: 10,
              padding: "5px 12px", fontSize: 12, fontWeight: 600,
              display: "flex", alignItems: "center", gap: 5,
            }}>
              Fraud AI Score
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F7C97A" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </div>

          {/* Range tabs */}
          <div style={{ display: "flex", gap: 4, marginBottom: 8, marginTop: 6 }}>
            {ranges.map((r) => (
              <button
                key={r}
                onClick={() => setActiveRange(r)}
                style={{
                  padding: "4px 10px", borderRadius: 8, border: "none", cursor: "pointer",
                  fontSize: 11, fontFamily: "Georgia, serif", fontWeight: 600,
                  background: activeRange === r ? "#3B1F0E" : "transparent",
                  color: activeRange === r ? "#fff" : "#A08060",
                  transition: "all 0.2s",
                }}
              >
                {r}
              </button>
            ))}
          </div>

          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={currentData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C4783A" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#C4783A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: "#C0A882", fontFamily: "Georgia" }} axisLine={false} tickLine={false} />
              <YAxis domain={[40, 100]} tick={{ fontSize: 10, fill: "#C0A882", fontFamily: "Georgia" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone" dataKey="score"
                stroke="#C4783A" strokeWidth={2.5}
                fill="url(#scoreGrad)"
                dot={(props) => {
                  const { cx, cy, index, payload } = props;
                  const isLast = index === currentData.length - 1;
                  if (!isLast) return <circle key={index} cx={cx} cy={cy} r={3} fill="#C4783A" stroke="#fff" strokeWidth={1.5} />;
                  return (
                    <g key={index}>
                      <circle cx={cx} cy={cy} r={6} fill="#3B1F0E" stroke="#fff" strokeWidth={2} />
                      <text x={cx} y={cy - 12} textAnchor="middle" fontSize={10} fill="#3B1F0E" fontFamily="Georgia" fontWeight={700}>
                        {payload.score}%
                      </text>
                    </g>
                  );
                }}
                activeDot={{ r: 6, fill: "#C4783A", stroke: "#fff", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Stress Level Card */}
        <div style={{
          background: "#fff", borderRadius: 20, padding: 18,
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginBottom: 4 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#3B1F0E" }}>Stress Level</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A08060" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>

          <div style={{ fontSize: 26, fontWeight: 800, color: "#3B1F0E", alignSelf: "flex-start" }}>8.2x</div>

          {/* Donut */}
          <DonutChart value={72} max={100} color="#C4783A" label="Core" size={110} />

          {/* Legend */}
          <div style={{ display: "flex", flexDirection: "column", gap: 4, width: "100%" }}>
            {[
              { label: "Core", color: "#C4783A", val: "72%" },
              { label: "REM", color: "#3B1F0E", val: "18%" },
              { label: "Post-REM", color: "#E8D5C0", val: "10%" },
            ].map((item) => (
              <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#6B4226" }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: item.color, flexShrink: 0 }} />
                <span style={{ flex: 1 }}>{item.label}</span>
                <span style={{ fontWeight: 700 }}>{item.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16 }}>
        {/* Sleep Level */}
        <div style={{
          background: "#fff", borderRadius: 20, padding: 18,
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#3B1F0E" }}>Sleep Level</span>
            <div style={{
              background: "#FFF3E8", borderRadius: 8, padding: "3px 8px",
              fontSize: 10, color: "#C4783A", fontWeight: 600,
            }}>Weekly</div>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#3B1F0E", marginBottom: 10 }}>
            8.2<span style={{ fontSize: 14, fontWeight: 600, color: "#A08060" }}>h</span>
          </div>
          <ResponsiveContainer width="100%" height={60}>
            <BarChart data={sleepData} barSize={8} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
                {sleepData.map((entry, index) => (
                  <Cell key={index} fill={entry.active ? "#C4783A" : "#E8D5C0"} />
                ))}
              </Bar>
              <XAxis dataKey="day" tick={{ fontSize: 9, fill: "#C0A882", fontFamily: "Georgia" }} axisLine={false} tickLine={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Health Journal */}
        <div style={{
          background: "#3B1F0E", borderRadius: 20, padding: 18,
          boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#F7F0E8" }}>Health Journal</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C4783A" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#F7C97A", marginBottom: 10 }}>
            16<span style={{ fontSize: 14, fontWeight: 600, color: "#A08060" }}>d</span>
          </div>
          {/* Dot calendar */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4,
          }}>
            {calendarDots.map((dot) => (
              <div
                key={dot.id}
                style={{
                  width: "100%", aspectRatio: "1",
                  borderRadius: "50%",
                  background: dot.highlight ? "#C4783A" : dot.filled ? "#6B4226" : "rgba(255,255,255,0.1)",
                }}
              />
            ))}
          </div>
        </div>

        {/* AI Chatbot */}
        <div style={{
          background: "#C4783A", borderRadius: 20, padding: 18,
          boxShadow: "0 4px 20px rgba(196,120,58,0.3)",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>AI Chatbot</span>
            <div style={{
              background: "rgba(255,255,255,0.2)", borderRadius: 8, padding: "3px 8px",
              fontSize: 10, color: "#fff", fontWeight: 600,
            }}>Active</div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: "#fff", marginBottom: 6 }}>
            187<span style={{ fontSize: 16 }}>+</span>
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginBottom: 14 }}>
            Conversations this month
          </div>
          {/* Chat bubbles decorative */}
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {["Explain photosynthesis...", "What is gravity?", "How do I study?"].map((msg, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.2)", borderRadius: 10,
                  padding: "5px 10px", fontSize: 10, color: "#fff",
                  opacity: 1 - i * 0.2,
                }}
              >
                {msg}
              </div>
            ))}
          </div>
        </div>

        {/* Go Pro */}
        <div style={{
          background: "#FFF3E8", borderRadius: 20, padding: 18,
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
          display: "flex", flexDirection: "column", justifyContent: "space-between",
          border: "1px solid #F0DCC8",
        }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#3B1F0E", marginBottom: 6 }}>
              Let's Go Pro Today! 🚀
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 14 }}>
              {["200K LLMs", "Unlimited contests", "Priority support"].map((feat) => (
                <div key={feat} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#6B4226" }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#C4783A" }} />
                  {feat}
                </div>
              ))}
            </div>
          </div>
          <button style={{
            background: "linear-gradient(135deg, #C4783A 0%, #8B4513 100%)",
            color: "#fff", border: "none", borderRadius: 12,
            padding: "9px 0", fontSize: 12, fontWeight: 700,
            cursor: "pointer", width: "100%", fontFamily: "Georgia, serif",
            boxShadow: "0 4px 12px rgba(196,120,58,0.4)",
          }}>
            Upgrade Now →
          </button>
        </div>
      </div>
    </div>
  );
}