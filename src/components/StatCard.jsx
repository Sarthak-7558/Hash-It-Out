
import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const StatCard = ({ title, value, icon: Icon, trend, trendUp }) => {
    const [isPulsing, setIsPulsing] = useState(false);

    useEffect(() => {
        setIsPulsing(true);
        const timer = setTimeout(() => setIsPulsing(false), 2000);
        return () => clearTimeout(timer);
    }, [value]);

    return (
        <div className={cn(
            "bg-gradient-to-br from-slate-900 to-slate-800 border rounded-2xl p-6 shadow-xl hover:scale-[1.02] transition-all duration-500 group relative overflow-hidden",
            isPulsing ? "border-indigo-500/40 shadow-indigo-500/10" : "border-slate-800/60"
        )}>
            {/* Pulse Glow Effect */}
            {isPulsing && (
                <div className="absolute inset-0 bg-indigo-500/5 animate-pulse pointer-events-none" />
            )}

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                    <p className="text-slate-400 text-sm font-medium group-hover:text-slate-300 transition-colors">{title}</p>
                    <h3 className={cn(
                        "text-3xl font-bold mt-1 tracking-tight transition-all duration-700",
                        isPulsing ? "text-indigo-400 scale-105" : "text-slate-100"
                    )}>
                        {value}
                    </h3>
                </div>
                <div className={cn(
                    "p-3 rounded-xl border transition-all duration-500",
                    isPulsing ? "bg-indigo-500/10 border-indigo-500/30" : "bg-slate-800/50 border-slate-700/50 group-hover:border-slate-600"
                )}>
                    <Icon className={cn(
                        "w-6 h-6 transition-colors",
                        isPulsing ? "text-indigo-400" : "text-indigo-400 group-hover:text-indigo-300"
                    )} />
                </div>
            </div>
            <div className="flex items-center gap-2 relative z-10">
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
