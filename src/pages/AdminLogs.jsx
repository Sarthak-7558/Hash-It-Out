
import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Clock, User, Shield, AlertCircle, CheckCircle, ClipboardList } from 'lucide-react';
import LoadingState from '../components/ui/LoadingState';
import EmptyState from '../components/ui/EmptyState';
import { useAdminData } from '../context/AdminDataContext';

const LogBadge = ({ type }) => {
    const styles = {
        Escalation: 'bg-red-500/10 text-red-500 border-red-500/20',
        'AI Action': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
        'Status Change': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
        Resolved: 'bg-green-500/10 text-green-500 border-green-500/20',
    };

    const defaultStyle = 'bg-slate-500/10 text-slate-400 border-slate-500/20';

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[type] || defaultStyle}`}>
            {type}
        </span>
    );
};

const AdminLogs = () => {
    const { logs } = useAdminData();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const filteredLogs = useMemo(() => {
        return logs.filter((log) => {
            const matchesSearch = log.userId.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesFilter = filterType === 'All' ||
                (filterType === 'AI Actions' && log.performedBy.includes('AI')) ||
                (filterType === 'Admin Actions' && log.performedBy.includes('Admin')) ||
                (filterType === 'Escalations' && log.actionType === 'Escalation') ||
                (filterType === 'Status Changes' && log.actionType === 'Status Change');

            return matchesSearch && matchesFilter;
        });
    }, [searchTerm, filterType, logs]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-950 p-8 flex items-center justify-center">
                <LoadingState message="Fetching system activity logs..." />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 p-6 space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold text-slate-100 tracking-tight">System Activity Logs</h1>
                    <p className="text-slate-400 text-lg">Track AI interventions, escalations, and administrative actions</p>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by User ID..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="relative w-full md:w-64">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4 h-4" />
                    <select
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer"
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >
                        <option value="All">All Actions</option>
                        <option value="AI Actions">AI Actions</option>
                        <option value="Admin Actions">Admin Actions</option>
                        <option value="Escalations">Escalations</option>
                        <option value="Status Changes">Status Changes</option>
                    </select>
                </div>
            </div>

            {/* Logs Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Timestamp</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Action Type</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">User ID</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Trigger Reason</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Performed By</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            {filteredLogs.length > 0 ? (
                                filteredLogs.map((log) => (
                                    <tr key={log.id} className="hover:bg-slate-800/40 transition-colors group">
                                        <td className="px-6 py-4 text-sm text-slate-400 font-mono">
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-3 h-3 text-slate-500" />
                                                {log.timestamp}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <LogBadge type={log.actionType} />
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium text-slate-200">
                                            <div className="flex items-center gap-2">
                                                <User className="w-3 h-3 text-slate-500" />
                                                {log.userId}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-400 max-w-xs truncate" title={log.triggerReason}>
                                            {log.triggerReason}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-300">
                                            <div className="flex items-center gap-2">
                                                {log.performedBy.includes('AI') ? (
                                                    <Shield className="w-3 h-3 text-cyan-500" />
                                                ) : (
                                                    <User className="w-3 h-3 text-indigo-400" />
                                                )}
                                                {log.performedBy}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium">
                                            <div className="flex items-center gap-2">
                                                {log.actionType === 'Resolved' ? (
                                                    <CheckCircle className="w-3 h-3 text-green-500" />
                                                ) : (
                                                    <AlertCircle className="w-3 h-3 text-amber-500" />
                                                )}
                                                <span className={log.actionType === 'Resolved' ? 'text-green-500' : 'text-slate-200'}>
                                                    {log.status}
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-0 py-0">
                                        <EmptyState
                                            title="No logs matching your search"
                                            description={`We couldn't find any log entries for "${searchTerm}".`}
                                            icon={ClipboardList}
                                        />
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminLogs;
