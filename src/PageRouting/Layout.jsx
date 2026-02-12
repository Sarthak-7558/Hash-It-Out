import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/app-sidebar";
import TopNavbar from "@/components/TopNavbar";

export default function Layout() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-screen overflow-hidden p-3 pt-4 bg-[#3B1F0E]">
        <AppSidebar className="fixed h-full" />

        {/* Main content */}
        <main className="flex-1 flex flex-col overflow-auto relative">
          <TopNavbar />
          <SidebarTrigger className="md:hidden" />

          {/* Right content area — rounded inner panel */}
          <div
            className="flex-1 min-w-0 overflow-hidden"
            style={{
              borderRadius: "20px",
              background: "#F7F0E8",
              marginLeft: "8px",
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
