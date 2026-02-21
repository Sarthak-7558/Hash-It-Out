
// import React, { useState, useEffect } from 'react';
// import LoadingState from '../components/ui/LoadingState';
// import {
//     LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
//     BarChart, Bar, Cell,
//     PieChart, Pie
// } from 'recharts';
// import { analyticsGlobalRiskTrend, affiliationRiskData, signalContributionData } from '../lib/mockData';

// const AdminAnalytics = () => {
//     const [isLoading, setIsLoading] = useState(true);

//     useEffect(() => {
//         const timer = setTimeout(() => setIsLoading(false), 800);
//         return () => clearTimeout(timer);
//     }, []);

//     if (isLoading) {
//         return (
//             <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
//                 <LoadingState message="Generating demographic analytics..." />
//             </div>
//         );
//     }
//     return (
//         <div className="min-h-screen bg-[#F8FAFC] p-8 md:p-10 space-y-10">
//             {/* Header */}
//             <div className="space-y-1">
//                 <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Analytics</h1>
//                 <p className="text-slate-500 text-lg font-medium">Population risk evolution and contribution metrics.</p>
//             </div>

//             {/* Grid Layout */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 min-w-0">

//                 {/* Section 1: Global Risk Trend */}
//                 <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-8">
//                     <div>
//                         <h3 className="text-xl font-bold text-slate-900">Population Risk Trajectory</h3>
//                         <p className="text-sm text-slate-500 font-medium">Average system risk levels monitored monthly.</p>
//                     </div>
//                     <div className="h-[450px] w-full">
//                         <ResponsiveContainer width="100%" height="100%">
//                             <LineChart data={analyticsGlobalRiskTrend} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
//                                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
//                                 <XAxis
//                                     dataKey="month"
//                                     axisLine={false}
//                                     tickLine={false}
//                                     tick={{ fill: '#94A3B8', fontSize: 13, fontWeight: 500 }}
//                                     dy={10}
//                                 />
//                                 <YAxis
//                                     axisLine={false}
//                                     tickLine={false}
//                                     tick={{ fill: '#94A3B8', fontSize: 13, fontWeight: 500 }}
//                                 />
//                                 <Tooltip
//                                     contentStyle={{
//                                         backgroundColor: '#ffffff',
//                                         border: '1px solid #E2E8F0',
//                                         borderRadius: '16px',
//                                         boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
//                                     }}
//                                     itemStyle={{ color: '#6366F1', fontWeight: 700 }}
//                                 />
//                                 <Line
//                                     type="monotone"
//                                     dataKey="value"
//                                     stroke="#6366F1"
//                                     strokeWidth={4}
//                                     dot={{ r: 6, fill: '#ffffff', stroke: '#6366F1', strokeWidth: 3 }}
//                                     activeDot={{ r: 8, fill: '#6366F1', stroke: '#ffffff', strokeWidth: 2 }}
//                                 />
//                             </LineChart>
//                         </ResponsiveContainer>
//                     </div>
//                 </div>

//                 {/* Section 2: Risk Distribution by Affiliation */}
//                 <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-8">
//                     <div>
//                         <h3 className="text-xl font-bold text-slate-900">Geographic & Sector Risk</h3>
//                         <p className="text-sm text-slate-500 font-medium">Risk distribution across organizational sectors.</p>
//                     </div>
//                     <div className="h-[350px] w-full">
//                         <ResponsiveContainer width="100%" height="100%">
//                             <BarChart data={affiliationRiskData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
//                                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
//                                 <XAxis
//                                     dataKey="name"
//                                     axisLine={false}
//                                     tickLine={false}
//                                     tick={{ fill: '#64748B', fontSize: 12, fontWeight: 600 }}
//                                     dy={12}
//                                 />
//                                 <YAxis
//                                     axisLine={false}
//                                     tickLine={false}
//                                     tick={{ fill: '#64748B', fontSize: 12, fontWeight: 600 }}
//                                 />
//                                 <Tooltip
//                                     cursor={{ fill: '#F8FAFC' }}
//                                     contentStyle={{
//                                         backgroundColor: '#ffffff',
//                                         border: '1px solid #E2E8F0',
//                                         borderRadius: '16px',
//                                         boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
//                                     }}
//                                 />
//                                 <Bar dataKey="score" radius={[10, 10, 10, 10]} barSize={40}>
//                                     {affiliationRiskData.map((entry, index) => (
//                                         <Cell key={`cell-${index}`} fill={entry.color} />
//                                     ))}
//                                 </Bar>
//                             </BarChart>
//                         </ResponsiveContainer>
//                     </div>
//                 </div>

//                 {/* Section 3: Signal Contribution Breakdown */}
//                 <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-8">
//                     <div>
//                         <h3 className="text-xl font-bold text-slate-900">Diagnostic Indicators</h3>
//                         <p className="text-sm text-slate-500 font-medium">Behavioral metric contribution weightage.</p>
//                     </div>
//                     <div className="h-[350px] w-full relative">
//                         <ResponsiveContainer width="100%" height="100%">
//                             <PieChart>
//                                 <Pie
//                                     data={signalContributionData}
//                                     cx="50%"
//                                     cy="50%"
//                                     innerRadius={90}
//                                     outerRadius={130}
//                                     paddingAngle={10}
//                                     dataKey="value"
//                                 >
//                                     {signalContributionData.map((entry, index) => (
//                                         <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
//                                     ))}
//                                 </Pie>
//                                 <Tooltip
//                                     contentStyle={{
//                                         backgroundColor: '#ffffff',
//                                         border: '1px solid #E2E8F0',
//                                         borderRadius: '16px',
//                                         boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
//                                     }}
//                                 />
//                             </PieChart>
//                         </ResponsiveContainer>

//                         {/* Custom Legend */}
//                         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
//                             <div className="text-center">
//                                 <span className="block text-3xl font-extrabold text-slate-900">AI</span>
//                                 <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weights</span>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="grid grid-cols-2 gap-6">
//                         {signalContributionData.map((item) => (
//                             <div key={item.name} className="flex items-center space-x-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
//                                 <div className="w-3.5 h-3.5 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
//                                 <div className="flex flex-col">
//                                     <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{item.name}</span>
//                                     <span className="text-lg font-extrabold text-slate-800 leading-none mt-0.5">{item.value}%</span>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//             </div>
//         </div>
//     );
// };

// export default AdminAnalytics;


import React, { useState, useEffect } from 'react';
import LoadingState from '../components/ui/LoadingState';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell,
    PieChart, Pie
} from 'recharts';
import { analyticsGlobalRiskTrend, affiliationRiskData, signalContributionData } from '../lib/mockData';

const AdminAnalytics = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
                <LoadingState message="Generating demographic analytics..." />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] p-8 md:p-10 space-y-6">
            {/* Header */}
            <div className="space-y-1">
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    System Analytics
                </h1>
                <p className="text-slate-500 text-base font-medium">
                    Population risk evolution and contribution metrics.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-w-0">

                {/* Global Risk Trend */}
                <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">
                            Population Risk Trajectory
                        </h3>
                        <p className="text-sm text-slate-500 font-medium">
                            Average system risk levels monitored monthly.
                        </p>
                    </div>

                    <div className="h-[320px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={analyticsGlobalRiskTrend}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#6366F1"
                                    strokeWidth={3}
                                    dot={{ r: 4 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Sector Risk */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">
                            Geographic & Sector Risk
                        </h3>
                        <p className="text-sm text-slate-500 font-medium">
                            Risk distribution across organizational sectors.
                        </p>
                    </div>

                    <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={affiliationRiskData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Bar dataKey="score" radius={[8, 8, 8, 8]} barSize={30}>
                                    {affiliationRiskData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Diagnostic Indicators */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">
                            Diagnostic Indicators
                        </h3>
                        <p className="text-sm text-slate-500 font-medium">
                            Behavioral metric contribution weightage.
                        </p>
                    </div>

                    <div className="h-[280px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={signalContributionData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {signalContributionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <div className="text-center">
                                <span className="block text-2xl font-extrabold text-slate-900">
                                    AI
                                </span>
                                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                    Weights
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {signalContributionData.map((item) => (
                            <div
                                key={item.name}
                                className="flex items-center space-x-3 bg-slate-50 p-3 rounded-2xl border border-slate-100"
                            >
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: item.color }}
                                />
                                <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase">
                                        {item.name}
                                    </span>
                                    <div className="text-lg font-extrabold text-slate-800">
                                        {item.value}%
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminAnalytics;
