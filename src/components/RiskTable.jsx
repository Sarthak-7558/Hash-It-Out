import React from 'react';
import RiskBadge from './RiskBadge';
import { Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const RiskTable = ({ data, variant = 'dark' }) => {
    const navigate = useNavigate();
    const isLight = variant === 'light';

    return (
        <div
            className={cn(
                "rounded-2xl shadow-xl overflow-hidden flex flex-col h-full border",
                isLight ? "bg-white border-slate-200" : "bg-slate-900 border-slate-800"
            )}
        >
            <div
                className={cn(
                    "p-6 border-b flex justify-between items-center backdrop-blur-sm sticky top-0 z-10",
                    isLight ? "bg-white/80 border-slate-100" : "bg-slate-900/50 border-slate-800"
                )}
            >
                <h3
                    className={cn(
                        "text-lg font-semibold",
                        isLight ? "text-slate-900" : "text-slate-100"
                    )}
                >
                    Risk Monitoring
                </h3>
                <button className="text-xs font-medium text-indigo-500 hover:text-indigo-600 transition-colors">
                    View All Users
                </button>
            </div>

            <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse">
                    <thead
                        className={cn(
                            "sticky top-0 z-0",
                            isLight
                                ? "bg-slate-50 text-slate-500"
                                : "bg-slate-950/50 text-slate-400"
                        )}
                    >
                        <tr>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">
                                User ID
                            </th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">
                                Age
                            </th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">
                                Affiliation
                            </th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">
                                Risk Score
                            </th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">
                                Level
                            </th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">
                                Last Check-in
                            </th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-right">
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
                                        ? "hover:bg-slate-50"
                                        : "hover:bg-slate-800/40"
                                )}
                            >
                                <td
                                    className={cn(
                                        "px-6 py-4 text-sm font-medium",
                                        isLight
                                            ? "text-slate-600 group-hover:text-slate-950"
                                            : "text-slate-300 group-hover:text-white"
                                    )}
                                >
                                    {user.id}
                                </td>

                                <td
                                    className={cn(
                                        "px-6 py-4 text-sm",
                                        isLight
                                            ? "text-slate-500"
                                            : "text-slate-400"
                                    )}
                                >
                                    {user.age}
                                </td>

                                <td
                                    className={cn(
                                        "px-6 py-4 text-sm",
                                        isLight
                                            ? "text-slate-500"
                                            : "text-slate-400"
                                    )}
                                >
                                    {user.affiliation}
                                </td>

                                <td
                                    className={cn(
                                        "px-6 py-4 text-sm font-mono",
                                        isLight
                                            ? "text-slate-600"
                                            : "text-slate-300"
                                    )}
                                >
                                    {user.riskScore}
                                </td>

                                <td className="px-6 py-4">
                                    <RiskBadge level={user.riskLevel} />
                                </td>

                                {/* ✅ FIXED LAST CHECK-IN */}
                                <td
                                    className={cn(
                                        "px-6 py-4 text-sm",
                                        isLight
                                            ? "text-slate-500"
                                            : "text-slate-400"
                                    )}
                                >
                                    {user.lastCheckin
                                        ? new Date(
                                              user.lastCheckin
                                          ).toLocaleString()
                                        : "N/A"}
                                </td>

                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(
                                                `/app/admin-user/${user.id}`
                                            );
                                        }}
                                        className={cn(
                                            "p-2 rounded-lg transition-all transform hover:scale-110",
                                            isLight
                                                ? "hover:bg-indigo-50 text-slate-400 hover:text-indigo-600"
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
