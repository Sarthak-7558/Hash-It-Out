import React from "react";
import {
  LayoutDashboard,
  Users,
  Activity,
  ShieldAlert,
  ClipboardList,
  Stethoscope,
  Brain,
} from "lucide-react";
import { UserButton, SignedIn, useUser } from "@clerk/clerk-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function AppSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();

  const mainItems = [
    { title: "Dashboard", url: "/app/admin-dashboard", icon: LayoutDashboard },
    { title: "Users", url: "/app/admin-users", icon: Users },
    { title: "Analytics", url: "/app/analytics", icon: Activity },
    { title: "Critical", url: "/app/admin-critical", icon: ShieldAlert },
    { title: "Logs", url: "/app/admin-logs", icon: ClipboardList },
    { title: "Interventions", url: "/app/hr-dashboard", icon: Stethoscope },

  ];

  return (
    <div
      className="flex flex-col h-full py-8 px-4 gap-6  transition-all duration-300"
      style={{
        width: "200px",
        background: "#2c1a0e",
        position: "relative",
        flexShrink: 0,
        zIndex: 40,
      }}
    >
      {/* Brand Section */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-3 px-2 mb-4 cursor-pointer group"
      >
        <div
          className="flex items-center justify-center shrink-0"
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "12px",
            background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
            boxShadow: "0 4px 12px rgba(245,158,11,0.2)",
          }}
        >
          <Brain className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
        </div>
        <div className="flex flex-col text-white">
          <span className="text-lg font-bold tracking-tight leading-none">MindFlow</span>
          <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mt-1">Admin Portal</span>
        </div>
      </div>

      {/* Main nav items */}
      <nav className="flex flex-col gap-1.5 flex-1 w-full">
        {mainItems.map((item) => {
          const isActive = location.pathname === item.url;
          return (
            <button
              key={item.title}
              onClick={() => navigate(item.url)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
                isActive
                  ? "bg-white/10 text-white"
                  : "text-stone-400 hover:bg-white/5 hover:text-stone-100"
              )}
            >
              <item.icon
                size={20}
                strokeWidth={isActive ? 2.5 : 2}
                className={cn("shrink-0", isActive ? "text-amber-500" : "text-stone-500 group-hover:text-stone-300")}
              />
              <span className={cn(
                "font-medium tracking-tight",
                isActive ? "text-white" : "text-stone-400 group-hover:text-stone-100"
              )}>
                {item.title}
              </span>

              {isActive && (
                <div className="absolute right-2 w-1.5 h-1.5 bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom section: account */}
      <div className="mt-auto pt-6 border-t border-white/10">
        <SignedIn>
          <div className="flex items-center gap-3 px-2 py-2 rounded-2xl bg-white/5">
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  userButtonAvatarBox: "w-9 h-9",
                  userButtonTrigger: "focus:shadow-none",
                },
              }}
            />
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold text-stone-100 truncate">Admin Settings</span>
              <span className="text-[11px] text-stone-500 truncate">Manage account</span>
            </div>
          </div>
        </SignedIn>
      </div>
    </div>
  );
}
