import React from "react";
import {
  Home,
  FileText,
  Sword,
  BarChart,
  History,
  Settings,
  ChevronLeft,
} from "lucide-react";
import { UserButton, SignedIn, useUser } from "@clerk/clerk-react";
import { useLocation } from "react-router-dom";

export default function AppSidebar() {
  const location = useLocation();
  const { user } = useUser();

  const mainItems = [
    { title: "Analytics", url: "/app/analytics", icon: FileText },
    { title: "Users", url: "/app/admin-users", icon: Sword },
    { title: "Dashboard", url: "/app", icon: Home },
    { title: "Logs", url: "/app/admin-logs", icon: BarChart },
    { title: "History", url: "/app/admin-critical", icon: History },
  ];

  return (
    <div
      className="flex flex-col items-center h-full py-4 px-2 mr-2 gap-3"
      style={{
        width: "64px",
        background: "#3B1F0E",
        borderRadius: "0",

        position: "relative",
        flexShrink: 0,
      }}
    >
      {/* Logo mark at top */}
      <div
        className="flex items-center justify-center mb-2"
        style={{
          width: "38px",
          height: "38px",
          borderRadius: "12px",
          background: "linear-gradient(135deg, #C4783A 0%, #8B4513 100%)",
          boxShadow: "0 2px 8px rgba(196,120,58,0.4)",
          flexShrink: 0,
        }}
      >
        {/* Simple diamond/dot logo mark */}
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="3" fill="white" opacity="0.9" />
          <circle cx="9" cy="3" r="1.5" fill="white" opacity="0.5" />
          <circle cx="9" cy="15" r="1.5" fill="white" opacity="0.5" />
          <circle cx="3" cy="9" r="1.5" fill="white" opacity="0.5" />
          <circle cx="15" cy="9" r="1.5" fill="white" opacity="0.5" />
        </svg>
      </div>

      {/* Divider */}
      <div
        style={{
          width: "32px",
          height: "1px",
          background: "rgba(255,255,255,0.08)",
          flexShrink: 0,
        }}
      />

      {/* Main nav icons */}
      <nav className="flex flex-col items-center justify-center gap-8 flex-1 w-full">
        {mainItems.map((item) => {
          const isActive = location.pathname === item.url;
          return (
            <a
              key={item.title}
              href={item.url}
              title={item.title}
              className="flex items-center justify-center transition-all"
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "14px",
                background: isActive
                  ? "linear-gradient(135deg, #C4783A 0%, #A0522D 100%)"
                  : "transparent",
                boxShadow: isActive
                  ? "0 4px 12px rgba(196,120,58,0.45)"
                  : "none",
                color: isActive ? "#fff" : "rgba(255,255,255,0.45)",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.8)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "rgba(255,255,255,0.45)";
                }
              }}
            >
              <item.icon size={18} strokeWidth={isActive ? 2.5 : 2} />
            </a>
          );
        })}
      </nav>

      {/* Divider */}
      <div
        style={{
          width: "32px",
          height: "1px",
          background: "rgba(255,255,255,0.08)",
          flexShrink: 0,
        }}
      />

      {/* Bottom section: account + settings */}
      <div className="flex flex-col items-center gap-1">
        {/* Settings */}
        <a
          href="#"
          title="Settings"
          className="flex items-center justify-center transition-all"
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "14px",
            color: "rgba(255,255,255,0.45)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.07)";
            e.currentTarget.style.color = "rgba(255,255,255,0.8)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "rgba(255,255,255,0.45)";
          }}
        >
          <Settings size={18} strokeWidth={2} />
        </a>

        {/* Clerk user avatar */}
        <div
          className="flex items-center justify-center"
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "14px",
            overflow: "visible",
          }}
        >
          <SignedIn>
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  userButtonAvatarBox: "w-7 h-7",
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