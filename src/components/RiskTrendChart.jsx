import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid
} from 'recharts';

const RiskTrendChart = ({ data = [], variant = 'dark' }) => {
    const isLight = variant === 'light';

    // 🔹 Normalize incoming data safely
    const normalizedData = data.map((item, index) => ({
        day: item.day || item.name || `Point ${index + 1}`,
        value:
            item.value ??
            item.riskScore ??
            0
    }));

    return (
        <div
            className={`rounded-2xl p-6 shadow-xl h-full flex flex-col border ${
                isLight
                    ? "bg-white border-slate-200"
                    : "bg-slate-900 border-slate-800"
            }`}
        >
            <div className="mb-6">
                <h3
                    className={`text-lg font-semibold ${
                        isLight ? "text-slate-900" : "text-slate-100"
                    }`}
                >
                    Risk Trends
                </h3>
                <p
                    className={`text-sm ${
                        isLight ? "text-slate-500" : "text-slate-400"
                    }`}
                >
                    Current risk score distribution
                </p>
            </div>

            <div className="flex-1 min-h-[300px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={normalizedData}
                        margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke={isLight ? "#f1f5f9" : "#1e293b"}
                        />

                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "#94a3b8",
                                fontSize: 12
                            }}
                            dy={10}
                        />

                        <YAxis
                            domain={[0, 100]}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "#94a3b8",
                                fontSize: 12
                            }}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: isLight
                                    ? '#ffffff'
                                    : '#0f172a',
                                borderColor: isLight
                                    ? '#e2e8f0'
                                    : '#1e293b',
                                borderRadius: '12px'
                            }}
                        />

                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke={isLight ? "#6366f1" : "#2dd4bf"}
                            strokeWidth={3}
                            dot={{
                                r: 4,
                                fill: isLight ? '#ffffff' : '#0f172a',
                                stroke: isLight ? "#6366f1" : "#2dd4bf",
                                strokeWidth: 2
                            }}
                            activeDot={{
                                r: 6
                            }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default RiskTrendChart;
