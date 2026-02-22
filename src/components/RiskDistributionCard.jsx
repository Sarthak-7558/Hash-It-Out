
import React from 'react';

const RiskDistributionCard = ({ data, variant = 'dark' }) => {
    const isLight = variant === 'light';

    return (
        <div className={`rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] h-full flex flex-col border transition-all duration-300 ${isLight ? "bg-white/80 backdrop-blur-sm border-slate-100" : "bg-slate-900 border-slate-800"
            }`}>
            <div className="mb-8">
                <h3 className={`text-xl font-bold tracking-tight ${isLight ? "text-slate-900" : "text-slate-100"}`}>Risk Distribution</h3>
                <p className={`text-sm font-medium ${isLight ? "text-slate-500" : "text-slate-400"}`}>Predictive analytics breakdown</p>
            </div>

            <div className="flex flex-col justify-center flex-1 space-y-8">
                {data.map((item) => (
                    <div key={item.name} className="space-y-3">
                        <div className="flex justify-between items-center text-sm font-semibold">
                            <span className={isLight ? "text-slate-600" : "text-slate-300"}>{item.name}</span>
                            <span className={isLight ? "text-slate-900" : "text-slate-100"}>{item.value}%</span>
                        </div>
                        <div className={`h-3 w-full rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-slate-800"}`}>
                            <div
                                className="h-full rounded-full transition-all duration-1000 ease-out shadow-sm"
                                style={{
                                    width: `${item.value}%`,
                                    backgroundColor: item.color,
                                    boxShadow: `0 0 12px ${item.color}40`
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className={`mt-8 pt-6 border-t ${isLight ? "border-slate-100" : "border-slate-800"}`}>
                <p className={`text-[11px] font-medium text-center uppercase tracking-wider ${isLight ? "text-slate-400" : "text-slate-500"}`}>
                    AI-Powered Risk Analysis
                </p>
            </div>
        </div>
    );
};

export default RiskDistributionCard;
