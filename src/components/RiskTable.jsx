
import React from 'react';
import RiskBadge from './RiskBadge';
import { Eye } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const RiskTable = ({ data }) => {
    const navigate = useNavigate();

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col h-full">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
                <h3 className="text-lg font-semibold text-slate-100">Risk Monitoring</h3>
                <button className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                    View All Users
                </button>
            </div>
            <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-950/50 text-slate-400 sticky top-0 z-0">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">User ID</th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Age</th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Affiliation</th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Risk Score</th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Level</th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Last Check-in</th>
                            <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                        {data.map((user) => (
                            <tr
                                key={user.id}
                                onClick={() => navigate(`/app/admin-user/${user.id}`)}
                                className="group hover:bg-slate-800/40 transition-all duration-200 cursor-pointer"
                            >
                                <td className="px-6 py-4 text-sm text-slate-300 font-medium group-hover:text-white">{user.id}</td>
                                <td className="px-6 py-4 text-sm text-slate-400">{user.age}</td>
                                <td className="px-6 py-4 text-sm text-slate-400">{user.affiliation}</td>
                                <td className="px-6 py-4 text-sm text-slate-300 font-mono">{user.riskScore}</td>
                                <td className="px-6 py-4">
                                    <RiskBadge level={user.riskLevel} />
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-400">{user.lastCheckIn}</td>
                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(`/app/admin-user/${user.id}`);
                                        }}
                                        className="p-2 hover:bg-slate-700/50 rounded-lg text-slate-400 hover:text-indigo-400 transition-all transform hover:scale-110"
                                    >
                                        <Eye className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RiskTable;
