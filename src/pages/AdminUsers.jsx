
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ChevronDown, Eye } from 'lucide-react';
import TopNavbar from '../components/TopNavbar';
import RiskBadge from '../components/RiskBadge';
import { riskMonitoringData, userDetailsData } from '../lib/mockData';

const AdminUsers = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [riskFilter, setRiskFilter] = useState('All');

    // Merge data to get names
    const users = riskMonitoringData.map(user => ({
        ...user,
        name: userDetailsData[user.id]?.name || `User ${user.id.split('-')[2]}`
    }));

    // Filter Logic
    const filteredUsers = users.filter(user => {
        const matchesSearch =
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.id.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesRisk =
            riskFilter === 'All' ? true :
                riskFilter === 'High' ? user.riskScore > 85 :
                    riskFilter === 'Medium' ? (user.riskScore >= 65 && user.riskScore <= 85) :
                        user.riskScore < 65; // Low

        return matchesSearch && matchesRisk;
    });

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
            <TopNavbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-100 tracking-tight">User Management</h1>
                        <p className="text-slate-400 mt-1">Monitor and manage user risk profiles.</p>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search by name or ID..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full sm:w-64 bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-600"
                            />
                        </div>

                        {/* Filter */}
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Filter className="h-4 w-4 text-slate-500" />
                            </div>
                            <select
                                value={riskFilter}
                                onChange={(e) => setRiskFilter(e.target.value)}
                                className="w-full sm:w-48 bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-lg pl-10 pr-8 py-2 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none appearance-none cursor-pointer hover:border-slate-700 transition-colors"
                            >
                                <option value="All">All Risks</option>
                                <option value="High">High Risk (&gt;85)</option>
                                <option value="Medium">Medium Risk (65-85)</option>
                                <option value="Low">Low Risk (&lt;65)</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-800 bg-slate-900/50">
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">User ID</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Name</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Affiliation</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Risk Score</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Level</th>
                                    <th className="p-4 text-xs font-semibold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {filteredUsers.length > 0 ? (
                                    filteredUsers.map((user) => (
                                        <tr
                                            key={user.id}
                                            onClick={() => navigate(`/app/admin-user/${user.id}`)}
                                            className="group hover:bg-slate-800/50 transition-colors cursor-pointer"
                                        >
                                            <td className="p-4 text-sm font-mono text-slate-500">{user.id}</td>
                                            <td className="p-4 text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                                                {user.name}
                                            </td>
                                            <td className="p-4 text-sm text-slate-400">{user.affiliation}</td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-lg font-bold ${user.riskScore > 80 ? 'text-red-500' :
                                                        user.riskScore > 60 ? 'text-amber-500' :
                                                            'text-emerald-500'
                                                        }`}>
                                                        {user.riskScore}
                                                    </span>
                                                    <span className="text-xs text-slate-600">/100</span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <RiskBadge level={user.riskLevel} />
                                            </td>
                                            <td className="p-4 text-right">
                                                <button
                                                    className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all"
                                                    title="View Profile"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        navigate(`/app/admin-user/${user.id}`);
                                                    }}
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="p-8 text-center text-slate-500">
                                            No users found matching your filters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminUsers;
