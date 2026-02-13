
import React from 'react';

const RiskDistributionCard = ({ data, variant = 'dark' }) => {
    const isLight = variant === 'light';

    return (
        <div className={`rounded-2xl p-6 shadow-xl h-full flex flex-col border ${isLight ? "bg-white border-slate-200" : "bg-slate-900 border-slate-800"
            }`}>
            <div className="mb-6">
                <h3 className={`text-lg font-semibold ${isLight ? "text-slate-900" : "text-slate-100"}`}>Risk Distribution</h3>
                <p className={`text-sm ${isLight ? "text-slate-500" : "text-slate-400"}`}>User risk level breakdown</p>
            </div>

            <div className="flex flex-col justify-center flex-1 space-y-6">
                {data.map((item) => (
                    <div key={item.name} className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                            <span className={isLight ? "text-slate-600 font-medium" : "text-slate-300 font-medium"}>{item.name}</span>
                            <span className={isLight ? "text-slate-900 font-bold" : "text-slate-100 font-bold"}>{item.value}%</span>
                        </div>
                        <div className={`h-2.5 w-full rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-slate-800"}`}>
                            <div
                                className="h-full rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${item.value}%`, backgroundColor: item.color }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className={`mt-6 pt-6 border-t ${isLight ? "border-slate-100" : "border-slate-800"}`}>
                <p className={`text-xs text-center ${isLight ? "text-slate-400" : "text-slate-500"}`}>
                    Based on recent AI assessments across all active users.
                </p>
            </div>
        </div>
    );
};

export default RiskDistributionCard;
