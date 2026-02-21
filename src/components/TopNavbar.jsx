import React from 'react';
import { NavLink } from 'react-router-dom';
import { Bell, Search, LayoutDashboard, Users, Activity, ClipboardList, Brain } from 'lucide-react';

const TopNavbar = () => {
    const navLinks = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/app/admin-dashboard' },
        { name: 'Users', icon: Users, path: '/app/admin-users' },
        { name: 'Analytics', icon: Activity, path: '/app/analytics' },
        { name: 'Logs', icon: ClipboardList, path: '/app/admin-logs' },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-slate-100 px-6 h-16 flex items-center justify-between shadow-sm">

            {/* Logo */}
            <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-sm">
                    <Brain className="w-5 h-5" />
                </div>
                <span className="text-slate-900 font-bold text-lg hidden md:block tracking-tight">
                    Reflect Admin
                </span>
            </div>

            {/* Navigation */}
            <div className="hidden md:flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        className={({ isActive }) =>
                            `flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all
                            ${isActive
                                ? 'bg-blue-600/10 text-blue-600 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700 hover:bg-white'
                            }`
                        }
                    >
                        <link.icon className="w-4 h-4" />
                        {link.name}
                    </NavLink>
                ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
                <div className="relative">
                    <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-slate-50 border border-slate-100 rounded-xl pl-10 pr-4 py-1.5 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 w-32 md:w-64 transition-all"
                    />
                </div>

                <button className="relative p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                </button>

            </div>
        </nav>
    );
};

export default TopNavbar;



