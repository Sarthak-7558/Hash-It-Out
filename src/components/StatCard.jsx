import React, { useState, useEffect } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendUp,
  variant = "dark",
}) => {
  const [isPulsing, setIsPulsing] = useState(false);
  const isLight = variant === "light";

  useEffect(() => {
    setIsPulsing(true);
    const timer = setTimeout(() => setIsPulsing(false), 2000);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div
      className={cn(
        "border rounded-2xl p-6 shadow-xl hover:scale-[1.02] transition-all duration-500 group relative overflow-hidden",
        isLight
          ? "bg-white border-slate-200"
          : "bg-gradient-to-br from-slate-900 to-slate-800 border-slate-800/60",
        isPulsing && !isLight && "border-indigo-500/40 shadow-indigo-500/10",
        isPulsing && isLight && "border-indigo-200 shadow-indigo-50",
      )}
    >
      {/* Pulse Glow Effect */}
      {isPulsing && (
        <div
          className={cn(
            "absolute inset-0 animate-pulse pointer-events-none",
            isLight ? "bg-indigo-50/30" : "bg-indigo-500/5",
          )}
        />
      )}

      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
          <p
            className={cn(
              "text-sm font-medium transition-colors",
              isLight
                ? "text-slate-500 group-hover:text-slate-600"
                : "text-slate-400 group-hover:text-slate-300",
            )}
          >
            {title}
          </p>
          <h3
            className={cn(
              "text-2xl font-bold mt-1 tracking-tight transition-all duration-700",
              isPulsing
                ? isLight
                  ? "text-indigo-600 scale-105"
                  : "text-indigo-400 scale-105"
                : isLight
                  ? "text-slate-900"
                  : "text-slate-100",
            )}
          >
            {value}
          </h3>
        </div>
        <div
          className={cn(
            "p-3 rounded-xl border transition-all duration-500",
            isLight
              ? isPulsing
                ? "bg-indigo-50 border-indigo-100"
                : "bg-slate-50 border-slate-100 group-hover:border-slate-200"
              : isPulsing
                ? "bg-indigo-500/10 border-indigo-500/30"
                : "bg-slate-800/50 border-slate-700/50 group-hover:border-slate-600",
          )}
        >
          <Icon
            className={cn(
              "w-6 h-6 transition-colors",
              isLight
                ? isPulsing
                  ? "text-indigo-600"
                  : "text-indigo-500"
                : isPulsing
                  ? "text-indigo-400"
                  : "text-indigo-400 group-hover:text-indigo-300",
            )}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 relative z-10">
        <div
          className={cn(
            "flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full",
            isLight
              ? trendUp
                ? "bg-emerald-50 text-emerald-600"
                : "bg-rose-50 text-rose-600"
              : trendUp
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-red-500/10 text-red-400",
          )}
        >
          {trendUp ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{trend}</span>
        </div>
        <span
          className={cn(
            "text-xs font-medium",
            isLight ? "text-slate-400" : "text-slate-500",
          )}
        >
          vs last month
        </span>
      </div>
    </div>
  );
};

export default StatCard;
