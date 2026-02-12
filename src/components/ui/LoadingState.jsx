import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingState = ({ message = "Loading dashboard data..." }) => {
    return (
        <div className="flex flex-col items-center justify-center p-12 min-h-[400px] w-full bg-slate-900/50 border border-slate-800 rounded-3xl backdrop-blur-sm animate-in fade-in duration-500">
            <div className="relative">
                <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full animate-pulse" />
                <Loader2 className="w-12 h-12 text-indigo-500 animate-spin relative z-10" />
            </div>
            <p className="mt-6 text-slate-400 font-medium tracking-wide animate-pulse">
                {message}
            </p>
        </div>
    );
};

export default LoadingState;
