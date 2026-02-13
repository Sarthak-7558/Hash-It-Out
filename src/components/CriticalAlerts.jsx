
import React from 'react';
import { AlertTriangle, AlertCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CriticalAlerts = ({ data, variant = 'dark' }) => {
    const navigate = useNavigate();
    const isLight = variant === 'light';

    return (
        <div className={`border rounded-2xl p-6 shadow-[0_0_15px_rgba(239,68,68,0.1)] relative overflow-hidden group transition-colors ${isLight
                ? "bg-rose-50 border-rose-200 hover:border-rose-300 shadow-rose-100"
                : "bg-slate-900 border-red-500/30 hover:border-red-500/50"
            }`}>

            {/* Background accents */}
            <div className={`absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl ${isLight ? "bg-rose-200/40" : "bg-red-500/10"
                }`}></div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">

                {/* Header & Stats */}
                <div className="flex items-start gap-4">
                    <div className={`p-3 border rounded-xl ${isLight ? "bg-white border-rose-100 shadow-sm" : "bg-red-500/10 border-red-500/20"
                        }`}>
                        <AlertTriangle className="w-8 h-8 text-rose-500 animate-pulse" />
                    </div>
                    <div>
                        <h3 className={`text-xl font-bold flex items-center gap-2 ${isLight ? "text-slate-900" : "text-slate-100"
                            }`}>
                            Critical Alerts
                            <span className="bg-rose-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">{data.totalHighRisk} Active</span>
                        </h3>
                        <p className={`text-sm mt-1 font-medium ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                            <span className="text-rose-600 font-bold">{data.escalationsToday}</span> escalations triggered today requiring immediate attention.
                        </p>
                    </div>
                </div>

                {/* Critical Cases List */}
                <div className={`flex-1 max-w-2xl rounded-xl border p-2 flex flex-col sm:flex-row gap-2 ${isLight ? "bg-white border-rose-100" : "bg-slate-950/50 border-slate-800"
                    }`}>
                    {data.criticalUsers.slice(0, 3).map((user) => (
                        <button
                            key={user.id}
                            onClick={() => navigate(`/app/admin-user/${user.id}`)}
                            className={`flex-1 flex items-center justify-between p-2 rounded-lg transition-colors text-left group/user ${isLight ? "hover:bg-rose-50/50" : "hover:bg-slate-800"
                                }`}
                        >
                            <div className="min-w-0">
                                <p className={`text-xs font-bold truncate ${isLight ? "text-slate-800" : "text-slate-200"}`}>{user.name}</p>
                                <p className="text-[10px] text-rose-600 font-bold truncate">{user.issue}</p>
                            </div>
                            <div className="text-right pl-2">
                                <span className={`block text-xs font-mono font-bold ${isLight ? "text-slate-700" : "text-slate-300"}`}>{user.riskScore}</span>
                                <span className={`text-[10px] ${isLight ? "text-slate-400" : "text-slate-500"}`}>{user.time}</span>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Action */}
                <div>
                    <button
                        onClick={() => navigate('/app/admin-critical')}
                        className={`flex items-center gap-2 text-sm font-bold transition-all px-5 py-3 rounded-xl border shadow-sm ${isLight
                                ? "bg-rose-600 text-white border-rose-700 hover:bg-rose-700 hover:shadow-md"
                                : "text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border-red-500/20"
                            }`}
                    >
                        View All Cases
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default CriticalAlerts;
