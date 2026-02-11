
import React from 'react';

const RiskDistributionCard = ({ data }) => {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl h-full flex flex-col">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-100">Risk Distribution</h3>
                <p className="text-sm text-slate-400">User risk level breakdown</p>
            </div>

            <div className="flex flex-col justify-center flex-1 space-y-6">
                {data.map((item) => (
                    <div key={item.name} className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-300 font-medium">{item.name}</span>
                            <span className="text-slate-100 font-bold">{item.value}%</span>
                        </div>
                        <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${item.value}%`, backgroundColor: item.color }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-800">
                <p className="text-xs text-slate-500 text-center">
                    Based on recent AI assessments across all active users.
                </p>
            </div>
        </div>
    );
};

export default RiskDistributionCard;
