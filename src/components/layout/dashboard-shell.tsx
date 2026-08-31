"use client";

import { SidebarProvider } from "@/hooks/use-sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { MobileSidebar } from "@/components/layout/mobile-sidebar";
import { AppNavbar } from "@/components/layout/app-navbar";
import { AppFooter } from "@/components/layout/app-footer";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex h-screen overflow-hidden">
        <AppSidebar />
        <MobileSidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <AppNavbar />
          <main className="flex-1 overflow-y-auto">
            <div className="container mx-auto p-4 lg:p-6">{children}</div>
          </main>
          <AppFooter />
        </div>
      </div>
    </SidebarProvider>
  );
}
