"use client";
import DashboardNavbar from "@/components/dashboardNavbar";
import DashboardSidebar from "@/components/dashboardSidebar";
import React, { ReactNode, useState } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
  showSidebar?: boolean;
  showNavbar?: boolean;
}

const DashboardLayout = ({
  children,
  showSidebar = true,
  showNavbar = true,
}: DashboardLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex min-h-screen">
      {isSidebarOpen && showSidebar && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
        />
      )}
      {showSidebar && (
        <div
          className="fixed inset-y-0 left-0 z-50 w-64 transform lg:translate-x-0 lg:static lg:inset-0"
          style={{}}
        >
          <DashboardSidebar isOpen={isSidebarOpen} close={closeSidebar} />
        </div>
      )}
      <div className="flex flex-col flex-1">
        {showNavbar && (
          <div className="sticky top-0 right-0 z-20 lg:border-b-[2px] bg-white lg:border-[#F5F5F5]">
            <DashboardNavbar toggleSidebar={toggleSidebar} />
          </div>
        )}
        <main className="flex-1 overflow-y-auto px-4 lg:px-8 py-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;