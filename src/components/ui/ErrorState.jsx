import React from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';

const ErrorState = ({
    message = "An error occurred while loading data.",
    onRetry
}) => {
    return (
        <div className="flex flex-col items-center justify-center p-12 min-h-[400px] w-full bg-red-500/5 border border-red-500/10 rounded-3xl animate-in scale-95 duration-500">
            <div className="p-4 bg-red-500/10 rounded-2xl mb-6 shadow-[0_0_20px_rgba(239,68,68,0.1)]">
                <AlertCircle className="w-8 h-8 text-red-400" />
            </div>
            <h3 className="text-xl font-semibold text-red-100 mb-2">Operation Failed</h3>
            <p className="text-red-400/70 text-center max-w-md mb-8">
                {message}
            </p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="flex items-center gap-2 px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-all shadow-lg shadow-red-500/20 active:scale-95"
                >
                    <RefreshCcw className="w-4 h-4" />
                    Try Again
                </button>
            )}
        </div>
    );
};

export default ErrorState;
