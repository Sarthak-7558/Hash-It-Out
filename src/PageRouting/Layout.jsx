import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/app-sidebar";

export default function Layout() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-screen overflow-hidden bg-[#FDFDFF]">
        {/* Subtle background gradient elements for a "Landing Page" feel */}
        <div className="fixed inset-0 pointer-events-none opacity-20 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-200 blur-[120px]" />
        </div>

        <AppSidebar className="fixed h-full" />

        {/* Main content */}
        <main className="flex-1 bg-[#2c1a0e] flex flex-col overflow-auto relative p-4 z-10">
          <SidebarTrigger className="md:hidden mb-2" />

          {/* Right content area — rounded inner panel with premium shadow */}
          <div
            className="flex-1 min-w-0 overflow-hidden transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100/80"
            style={{
              borderRadius: "32px",
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(20px)",
              marginLeft: "8px",
            }}
          >
            <div className="h-full w-full overflow-y-auto scroll-smooth custom-scrollbar">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
