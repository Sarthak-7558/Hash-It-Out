
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const StatCard = ({ title, value, icon: Icon, trend, trendUp }) => {
    return (
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800/60 rounded-2xl p-6 shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-slate-400 text-sm font-medium group-hover:text-slate-300 transition-colors">{title}</p>
                    <h3 className="text-3xl font-bold text-slate-100 mt-1 tracking-tight">{value}</h3>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50 group-hover:border-slate-600 transition-colors">
                    <Icon className="w-6 h-6 text-indigo-400 group-hover:text-indigo-300" />
                </div>
            </div>
            <div className="flex items-center gap-2">
                <div className={cn(
                    "flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full",
                    trendUp ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                )}>
                    {trendUp ? (
                        <TrendingUp className="w-3 h-3" />
                    ) : (
                        <TrendingDown className="w-3 h-3" />
                    )}
                    <span>{trend}</span>
                </div>
                <span className="text-slate-500 text-xs font-medium">vs last month</span>
            </div>
        </div>
    );
};

export default StatCard;
