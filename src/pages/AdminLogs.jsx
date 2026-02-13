
import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Clock, User, Shield, AlertCircle, CheckCircle, ClipboardList } from 'lucide-react';
import LoadingState from '../components/ui/LoadingState';
import EmptyState from '../components/ui/EmptyState';
import { useAdminData } from '../context/AdminDataContext';

const LogBadge = ({ type }) => {
    const styles = {
        Escalation: 'bg-rose-50 text-rose-600 border-rose-100',
        'AI Action': 'bg-indigo-50 text-indigo-600 border-indigo-100',
        'Status Change': 'bg-amber-50 text-amber-600 border-amber-100',
        Resolved: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    };

    const defaultStyle = 'bg-slate-50 text-slate-500 border-slate-100';

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${styles[type] || defaultStyle}`}>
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
            <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
                <LoadingState message="Fetching system activity logs..." />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] p-8 md:p-10 space-y-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Activity Logs</h1>
                    <p className="text-slate-500 text-lg font-medium">Audit trail of AI interventions and administrative overrides.</p>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 flex flex-col md:flex-row gap-5 items-center shadow-sm">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by User ID..."
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-2.5 pl-10 pr-4 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all placeholder:text-slate-400"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="relative w-full md:w-72">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <select
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-2.5 pl-10 pr-10 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all appearance-none cursor-pointer"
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
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 text-slate-400 border-b border-slate-100">
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest">Timestamp</th>
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest">Action Type</th>
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest">User ID</th>
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest">Trigger Reason</th>
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest">Performed By</th>
                                <th className="px-6 py-5 font-bold text-xs uppercase tracking-widest">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredLogs.length > 0 ? (
                                filteredLogs.map((log) => (
                                    <tr key={log.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-6 py-5 text-sm text-slate-400 font-mono">
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-3.5 h-3.5 text-slate-300" />
                                                {log.timestamp}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <LogBadge type={log.actionType} />
                                        </td>
                                        <td className="px-6 py-5 text-sm font-bold text-slate-700">
                                            <div className="flex items-center gap-2">
                                                <User className="w-3.5 h-3.5 text-slate-300" />
                                                {log.userId}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-slate-500 max-w-xs truncate font-medium" title={log.triggerReason}>
                                            {log.triggerReason}
                                        </td>
                                        <td className="px-6 py-5 text-sm">
                                            <div className="flex items-center gap-2">
                                                {log.performedBy.includes('AI') ? (
                                                    <Shield className="w-3.5 h-3.5 text-indigo-500" />
                                                ) : (
                                                    <User className="w-3.5 h-3.5 text-amber-500" />
                                                )}
                                                <span className="font-bold text-slate-600">{log.performedBy}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-sm font-bold">
                                            <div className="flex items-center gap-2">
                                                {log.actionType === 'Resolved' ? (
                                                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                                                ) : (
                                                    <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                                                )}
                                                <span className={log.actionType === 'Resolved' ? 'text-emerald-600' : 'text-slate-600'}>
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
                                            description={`We couldn't find any log entries matching your criteria.`}
                                            icon={ClipboardList}
                                            variant="light"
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
