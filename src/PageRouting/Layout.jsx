import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/app-sidebar";

export default function Layout() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-screen overflow-hidden bg-slate-50">
        <AppSidebar className="fixed h-full" />

        {/* Main content */}
        <main className="flex-1 flex flex-col overflow-auto relative p-3">

          <SidebarTrigger className="md:hidden" />

          {/* Right content area — rounded inner panel */}
          <div
            className="flex-1 min-w-0 overflow-hidden shadow-sm border border-slate-200"
            style={{
              borderRadius: "24px",
              background: "#FFFFFF",
              marginLeft: "4px",
            }}
          >
            <div className="h-full w-full overflow-y-auto">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
