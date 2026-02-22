import React from 'react';
import RiskBadge from './RiskBadge';
import { Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from "@/lib/utils";

const RiskTable = ({ data, variant = 'dark' }) => {
    const navigate = useNavigate();
    const isLight = variant === 'light';

    return (
        <div
            className={cn(
                "rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden flex flex-col h-full border transition-all duration-300",
                isLight ? "bg-white/80 backdrop-blur-sm border-slate-100" : "bg-slate-900 border-slate-800"
            )}
        >
            <div
                className={cn(
                    "p-8 border-b flex justify-between items-center sticky top-0 z-10",
                    isLight ? "bg-transparent border-slate-100" : "bg-slate-900/50 border-slate-800"
                )}
            >
                <h3
                    className={cn(
                        "text-xl font-bold tracking-tight",
                        isLight ? "text-slate-900" : "text-slate-100"
                    )}
                >
                    Risk Monitoring
                </h3>
                <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                    View full directory
                </button>
            </div>

            <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse">
                    <thead
                        className={cn(
                            "sticky top-0 z-0",
                            isLight
                                ? "bg-slate-50/50 text-slate-500"
                                : "bg-slate-950/50 text-slate-400"
                        )}
                    >
                        <tr>
                            <th className="px-8 py-5 font-bold text-sm uppercase tracking-wider">
                                User ID
                            </th>
                            <th className="px-8 py-5 font-bold text-sm uppercase tracking-wider">
                                Age
                            </th>
                            <th className="px-8 py-5 font-bold text-sm uppercase tracking-wider">
                                Affiliation
                            </th>
                            <th className="px-8 py-5 font-bold text-sm uppercase tracking-wider">
                                Risk Score
                            </th>
                            <th className="px-8 py-5 font-bold text-sm uppercase tracking-wider">
                                Level
                            </th>
                            <th className="px-8 py-5 font-bold text-sm uppercase tracking-wider">
                                Last Check-in
                            </th>
                            <th className="px-8 py-5 font-bold text-sm uppercase tracking-wider text-right">
                                Action
                            </th>
                        </tr>
                    </thead>

                    <tbody
                        className={cn(
                            "divide-y",
                            isLight
                                ? "divide-slate-100"
                                : "divide-slate-800/50"
                        )}
                    >
                        {data.map((user) => (
                            <tr
                                key={user.id}
                                onClick={() =>
                                    navigate(`/app/admin-user/${user.id}`)
                                }
                                className={cn(
                                    "group transition-all duration-200 cursor-pointer",
                                    isLight
                                        ? "hover:bg-blue-50/30"
                                        : "hover:bg-slate-800/40"
                                )}
                            >
                                <td
                                    className={cn(
                                        "px-8 py-5 text-sm font-medium",
                                        isLight
                                            ? "text-slate-600 group-hover:text-blue-700"
                                            : "text-slate-300 group-hover:text-white"
                                    )}
                                >
                                    {user.id}
                                </td>

                                <td
                                    className={cn(
                                        "px-8 py-5 text-sm",
                                        isLight
                                            ? "text-slate-500"
                                            : "text-slate-400"
                                    )}
                                >
                                    {user.age}
                                </td>

                                <td
                                    className={cn(
                                        "px-8 py-5 text-sm",
                                        isLight
                                            ? "text-slate-500"
                                            : "text-slate-400"
                                    )}
                                >
                                    {user.affiliation}
                                </td>

                                <td
                                    className={cn(
                                        "px-8 py-5 text-sm font-mono font-bold",
                                        isLight
                                            ? "text-slate-600"
                                            : "text-slate-300"
                                    )}
                                >
                                    {user.riskScore}
                                </td>

                                <td className="px-8 py-5">
                                    <RiskBadge level={user.riskLevel} />
                                </td>

                                {/* ✅ FIXED LAST CHECK-IN */}
                                <td
                                    className={cn(
                                        "px-8 py-5 text-sm",
                                        isLight
                                            ? "text-slate-500"
                                            : "text-slate-400"
                                    )}
                                >
                                    {user.lastCheckin
                                        ? new Date(
                                            user.lastCheckin
                                        ).toLocaleString(undefined, {
                                            month: 'short',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })
                                        : "N/A"}
                                </td>

                                <td className="px-8 py-5 text-right">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(
                                                `/app/admin-user/${user.id}`
                                            );
                                        }}
                                        className={cn(
                                            "p-3 rounded-xl transition-all transform hover:scale-110",
                                            isLight
                                                ? "bg-slate-50 text-slate-400 hover:text-blue-600 group-hover:bg-white overflow-hidden shadow-sm"
                                                : "hover:bg-slate-700/50 text-slate-400 hover:text-indigo-400"
                                        )}
                                    >
                                        <Eye className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RiskTable;
