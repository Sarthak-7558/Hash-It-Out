import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ChevronDown, Eye, Users } from 'lucide-react';
import RiskBadge from '../components/RiskBadge';
import LoadingState from '../components/ui/LoadingState';
import EmptyState from '../components/ui/EmptyState';
import { useAdminData } from '../context/AdminDataContext';

const AdminUsers = () => {
    const { users } = useAdminData();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [riskFilter, setRiskFilter] = useState('All');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    // Filter Logic
    const filteredUsers = users.filter(user => {
        const matchesSearch =
            (user.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
            (user.id?.toLowerCase() || '').includes(searchTerm.toLowerCase());

        const matchesRisk = riskFilter === 'All' ? true : user.riskLevel === riskFilter;

        return matchesSearch && matchesRisk;
    });

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-50 p-8 flex items-center justify-center">
                <LoadingState message="Fetching user directory..." />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">User Directory</h1>
                        <p className="text-slate-500 mt-1 font-medium">Manage and audit student health risk profiles.</p>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full sm:w-72 bg-white border border-slate-200 text-slate-900 text-sm rounded-xl pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm placeholder:text-slate-400"
                            />
                        </div>

                        {/* Filter */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Filter className="h-4 w-4 text-slate-400" />
                            </div>
                            <select
                                value={riskFilter}
                                onChange={(e) => setRiskFilter(e.target.value)}
                                className="w-full sm:w-48 bg-white border border-slate-200 text-slate-900 text-sm rounded-xl pl-10 pr-10 py-2.5 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none appearance-none cursor-pointer hover:border-slate-300 transition-colors shadow-sm font-medium"
                            >
                                <option value="All">All Risks</option>
                                <option value="High">High Risk</option>
                                <option value="Medium">Medium Risk</option>
                                <option value="Low">Low Risk</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* User Table Section */}
                <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                    {filteredUsers.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-100 bg-slate-50/50">
                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-slate-500">User ID</th>
                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-slate-500">Name</th>
                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-slate-500">Affiliation</th>
                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-slate-500">Risk Score</th>
                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-slate-500">Level</th>
                                        <th className="p-5 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredUsers.map((user) => (
                                        <tr
                                            key={user.id}
                                            onClick={() => navigate(`/app/admin-user/${user.id}`)}
                                            className="group hover:bg-slate-50/80 transition-colors cursor-pointer"
                                        >
                                            <td className="p-5 text-sm font-mono text-slate-400">{user.id}</td>
                                            <td className="p-5 text-sm font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">
                                                {user.name}
                                            </td>
                                            <td className="p-5 text-sm text-slate-500 font-medium">{user.affiliation}</td>
                                            <td className="p-5">
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-base font-extrabold ${user.riskScore > 80 ? 'text-rose-600' :
                                                        user.riskScore > 60 ? 'text-amber-600' :
                                                            'text-emerald-600'
                                                        }`}>
                                                        {user.riskScore}
                                                    </span>
                                                    <span className="text-[10px] text-slate-400 font-bold uppercase">Points</span>
                                                </div>
                                            </td>
                                            <td className="p-5">
                                                <RiskBadge level={user.riskLevel} />
                                            </td>
                                            <td className="p-5 text-right">
                                                <button
                                                    className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                                                    title="View Profile"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        navigate(`/app/admin-user/${user.id}`);
                                                    }}
                                                >
                                                    <Eye className="w-5 h-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <EmptyState
                            title="No users found"
                            description={`We couldn't find any users matching "${searchTerm}" matching your filter.`}
                            icon={Users}
                            variant="light"
                        />
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminUsers;
