
import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const RiskBadge = ({ level }) => {
    const styles = {
        High: 'bg-red-500/10 text-red-500 border-red-500/20',
        Medium: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
        Low: 'bg-green-500/10 text-green-500 border-green-500/20',
    };

    const defaultStyle = 'bg-slate-500/10 text-slate-500 border-slate-500/20';

    return (
        <span
            className={cn(
                'px-2.5 py-0.5 rounded-full text-xs font-medium border',
                styles[level] || defaultStyle
            )}
        >
            {level}
        </span>
    );
};

export default RiskBadge;
