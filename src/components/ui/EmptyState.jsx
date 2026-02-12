import React from 'react';
import { Info } from 'lucide-react';

const EmptyState = ({
    title = "No results found",
    description = "We couldn't find any data matching your current filters.",
    icon: Icon = Info
}) => {
    return (
        <div className="flex flex-col items-center justify-center p-12 min-h-[300px] w-full bg-slate-900/30 border border-slate-800/50 border-dashed rounded-3xl animate-in zoom-in-95 duration-500">
            <div className="p-4 bg-slate-800/50 rounded-2xl mb-6">
                <Icon className="w-8 h-8 text-slate-500" />
            </div>
            <h3 className="text-xl font-semibold text-slate-200 mb-2">{title}</h3>
            <p className="text-slate-500 text-center max-w-sm leading-relaxed">
                {description}
            </p>
        </div>
    );
};

export default EmptyState;
