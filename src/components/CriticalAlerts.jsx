
import React from 'react';
import { AlertTriangle, AlertCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CriticalAlerts = ({ data }) => {
    const navigate = useNavigate();

    return (
        <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-6 shadow-[0_0_15px_rgba(239,68,68,0.1)] relative overflow-hidden group hover:border-red-500/50 transition-colors">

            {/* Background accents */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-red-500/10 rounded-full blur-2xl"></div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">

                {/* Header & Stats */}
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                        <AlertTriangle className="w-8 h-8 text-red-500 animate-pulse" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                            Critical Alerts
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{data.totalHighRisk} Active</span>
                        </h3>
                        <p className="text-slate-400 text-sm mt-1">
                            <span className="text-red-400 font-semibold">{data.escalationsToday}</span> escalations triggered today requiring immediate attention.
                        </p>
                    </div>
                </div>

                {/* Critical Cases List */}
                <div className="flex-1 max-w-2xl bg-slate-950/50 rounded-xl border border-slate-800 p-2 flex flex-col sm:flex-row gap-2">
                    {data.criticalUsers.slice(0, 3).map((user) => (
                        <button
                            key={user.id}
                            onClick={() => navigate(`/app/admin-user/${user.id}`)}
                            className="flex-1 flex items-center justify-between p-2 hover:bg-slate-800 rounded-lg transition-colors text-left group/user"
                        >
                            <div className="min-w-0">
                                <p className="text-xs font-bold text-slate-200 truncate">{user.name}</p>
                                <p className="text-[10px] text-red-400 truncate">{user.issue}</p>
                            </div>
                            <div className="text-right pl-2">
                                <span className="block text-xs font-mono font-bold text-slate-300">{user.riskScore}</span>
                                <span className="text-[10px] text-slate-500">{user.time}</span>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Action */}
                <div>
                    <button
                        onClick={() => navigate('/app/admin-critical')}
                        className="flex items-center gap-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors bg-red-500/10 hover:bg-red-500/20 px-4 py-2.5 rounded-lg border border-red-500/20"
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
