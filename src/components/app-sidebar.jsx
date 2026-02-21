import React from "react";
import {
  LayoutDashboard,
  Users,
  Activity,
  ShieldAlert,
  ClipboardList,
  Stethoscope,
  Settings,
  Brain,
} from "lucide-react";
import { UserButton, SignedIn, useUser } from "@clerk/clerk-react";
import { useLocation, useNavigate } from "react-router-dom";

export default function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();

  const mainItems = [
    { title: "Dashboard", url: "/app/admin-dashboard", icon: LayoutDashboard },
    { title: "Users", url: "/app/admin-users", icon: Users },
    { title: "Analytics", url: "/app/analytics", icon: Activity },
    { title: "Critical", url: "/app/admin-critical", icon: ShieldAlert },
    { title: "Interventions", url: "/app/hr-interventions", icon: Stethoscope },
    { title: "Logs", url: "/app/admin-logs", icon: ClipboardList },
  ];

  return (
    <div
      className="flex flex-col items-center h-full py-6 px-3 mr-2 gap-4 border-r border-slate-100 shadow-sm"
      style={{
        width: "72px",
        background: "#FFFFFF",
        position: "relative",
        flexShrink: 0,
        zIndex: 40,
      }}
    >
      {/* Logo mark at top */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center justify-center mb-4 cursor-pointer group"
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "16px",
          background: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
          boxShadow: "0 4px 12px rgba(37,99,235,0.2)",
          flexShrink: 0,
        }}
      >
        <Brain className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </div>

      {/* Divider */}
      <div className="w-8 h-px bg-slate-100 shrink-0" />

      {/* Main nav icons */}
      <nav className="flex flex-col items-center gap-5 flex-1 w-full mt-4">
        {mainItems.map((item) => {
          const isActive = location.pathname === item.url;
          return (
            <button
              key={item.title}
              onClick={() => navigate(item.url)}
              title={item.title}
              className="flex items-center justify-center transition-all relative group"
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: isActive ? "rgba(37,99,235,0.1)" : "transparent",
                color: isActive ? "#2563eb" : "#94a3b8",
                flexShrink: 0,
              }}
            >
              <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />

              {isActive && (
                <div className="absolute right-[-14px] w-1 h-6 bg-blue-600 rounded-l-full" />
              )}

              {!isActive && (
                <div className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                  {item.title}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="w-8 h-px bg-slate-100 shrink-0" />

      {/* Bottom section: account + settings */}
      <div className="flex flex-col items-center gap-4 mb-2">
        {/* Settings */}
        <button
          title="Settings"
          className="flex items-center justify-center transition-all text-slate-400 hover:text-slate-600 hover:bg-slate-50"
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "14px",
          }}
        >
          <Settings size={22} strokeWidth={2} />
        </button>

        {/* Clerk user avatar */}
        <div
          className="flex items-center justify-center"
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "14px",
          }}
        >
          <SignedIn>
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  userButtonAvatarBox: "w-8 h-8",
                  userButtonTrigger: "focus:shadow-none",
                },
              }}
            />
          </SignedIn>
        </div>
      </div>
    </div>
  );
}
