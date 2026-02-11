
// import React from 'react';
// import { Bell, Search, LayoutDashboard, Users, BarChart2, FileText } from 'lucide-react';

// const TopNavbar = () => {
//     const navLinks = [
//         { name: 'Dashboard', icon: LayoutDashboard, active: true },
//         { name: 'Users', icon: Users, active: false },
//         { name: 'Analytics', icon: BarChart2, active: false },
//         { name: 'Logs', icon: FileText, active: false },
//     ];

//     return (
//         <nav className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 px-6 h-16 flex items-center justify-between">
//             {/* Logo/Brand */}
//             <div className="flex items-center gap-2">
//                 <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
//                     <span className="text-white font-bold text-lg">M</span>
//                 </div>
//                 <span className="text-slate-100 font-bold text-lg hidden md:block">MindGuard Admin</span>
//             </div>

//             {/* Center Navigation */}
//             <div className="hidden md:flex items-center gap-1 bg-slate-950/50 p-1 rounded-lg border border-slate-800">
//                 {navLinks.map((link) => (
//                     <button
//                         key={link.name}
//                         className={`
//               flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all
//               ${link.active
//                                 ? 'bg-indigo-600/10 text-indigo-400'
//                                 : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}
//             `}
//                     >
//                         <link.icon className="w-4 h-4" />
//                         {link.name}
//                     </button>
//                 ))}
//             </div>

//             {/* Right Actions */}
//             <div className="flex items-center gap-4">
//                 <div className="relative">
//                     <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
//                     <input
//                         type="text"
//                         placeholder="Search..."
//                         className="bg-slate-950 border border-slate-800 rounded-full pl-10 pr-4 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 w-32 md:w-64 transition-all"
//                     />
//                 </div>

//                 <button className="relative p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-full transition-colors">
//                     <Bell className="w-5 h-5" />
//                     <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
//                 </button>

//                 <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
//                     <div className="text-right hidden sm:block">
//                         <p className="text-sm font-medium text-slate-200">Admin User</p>
//                         <p className="text-xs text-slate-500">Super Admin</p>
//                     </div>
//                     <div className="w-9 h-9 bg-slate-700 rounded-full flex items-center justify-center border-2 border-slate-800 overflow-hidden">
//                         <span className="text-xs font-bold text-slate-300">AD</span>
//                     </div>
//                 </div>
//             </div>
//         </nav>
//     );
// };

// export default TopNavbar;


import React from 'react';
import { NavLink } from 'react-router-dom';
import { Bell, Search, LayoutDashboard, Users, BarChart2, FileText } from 'lucide-react';

const TopNavbar = () => {
    const navLinks = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/app' },
        { name: 'Users', icon: Users, path: '/app/admin-users' },
        { name: 'Analytics', icon: BarChart2, path: '/app/admin-analytics' },
        { name: 'Logs', icon: FileText, path: '/app/admin-logs' },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 px-6 h-16 flex items-center justify-between">
            
            {/* Logo */}
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">M</span>
                </div>
                <span className="text-slate-100 font-bold text-lg hidden md:block">
                    MindGuard Admin
                </span>
            </div>

            {/* Navigation */}
            <div className="hidden md:flex items-center gap-1 bg-slate-950/50 p-1 rounded-lg border border-slate-800">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        className={({ isActive }) =>
                            `flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all
                            ${
                                isActive
                                    ? 'bg-indigo-600/10 text-indigo-400'
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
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
                        className="bg-slate-950 border border-slate-800 rounded-full pl-10 pr-4 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 w-32 md:w-64 transition-all"
                    />
                </div>

                <button className="relative p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-full transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
                </button>

                <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-slate-200">Admin User</p>
                        <p className="text-xs text-slate-500">Super Admin</p>
                    </div>
                    <div className="w-9 h-9 bg-slate-700 rounded-full flex items-center justify-center border-2 border-slate-800 overflow-hidden">
                        <span className="text-xs font-bold text-slate-300">AD</span>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default TopNavbar;

