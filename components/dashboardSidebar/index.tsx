"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import Image from "next/image";
import ActiveHomeIcon from "../../public/assets/icons/dashboard/active-home-icon.svg";
import InactiveHomeIcon from "../../public/assets/icons/dashboard/inactive-home-icon.svg";
import ActiveMyApplicationsIcon from "../../public/assets/icons/dashboard/active-my-applications-icon.svg";
import InactiveMyApplicationsIcon from "../../public/assets/icons/dashboard/inactive-my-applications-icon.svg";
import ActiveBidApplicationsIcon from "../../public/assets/icons/dashboard/active-bid-applications-icon.svg";
import InactiveBidApplicationsIcon from "../../public/assets/icons/dashboard/inactive-bid-applications-icon.svg";
import ActiveInvoicesIcon from "../../public/assets/icons/dashboard/active-invoices-icon.svg";
import InactiveInvoicesIcon from "../../public/assets/icons/dashboard/inactive-invoices-icon.svg";

const DashboardSidebar = ({
  isOpen,
  close,
}: {
  isOpen: boolean;
  close: () => void;
}) => {
  const path = usePathname();

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const routes = [
    {
      name: "Home",
      path: "/Dashboard/home",
      activeIcon: ActiveHomeIcon,
      inactiveIcon: InactiveHomeIcon,
    },
    {
      name: "My Applications",
      path: "/Dashboard/my-applications",
      activeIcon: ActiveMyApplicationsIcon,
      inactiveIcon: InactiveMyApplicationsIcon,
    },
    {
      name: "Companies",
      path: "/companies",
      activeIcon: ActiveBidApplicationsIcon,
      inactiveIcon: InactiveBidApplicationsIcon,
    },
    {
      name: "System Settings",
      path: "/Dashboard/system-settings",
      activeIcon: ActiveInvoicesIcon,
      inactiveIcon: InactiveInvoicesIcon,
    },
  ];

  return (
    <nav
      id="dashboard-sidebar"
      className={`fixed inset-y-0 left-0 transform ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 transition duration-200 ease-in-out z-50 w-64 bg-[#135E35] text-white h-full 
        flex flex-col justify-between`}
    >
      {isOpen && (
        <button
          className="lg:hidden text-white text-2xl absolute top-4 right-4 z-50"
          onClick={close}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z" fill="white"/>
            <path d="M9.16986 15.58C8.97986 15.58 8.78986 15.51 8.63986 15.36C8.34986 15.07 8.34986 14.59 8.63986 14.3L14.2999 8.63999C14.5899 8.34999 15.0699 8.34999 15.3599 8.63999C15.6499 8.92999 15.6499 9.40998 15.3599 9.69998L9.69986 15.36C9.55986 15.51 9.35986 15.58 9.16986 15.58Z" fill="white"/>
            <path d="M14.8299 15.58C14.6399 15.58 14.4499 15.51 14.2999 15.36L8.63986 9.69998C8.34986 9.40998 8.34986 8.92999 8.63986 8.63999C8.92986 8.34999 9.40986 8.34999 9.69986 8.63999L15.3599 14.3C15.6499 14.59 15.6499 15.07 15.3599 15.36C15.2099 15.51 15.0199 15.58 14.8299 15.58Z" fill="white"/>
          </svg>
        </button>
      )}

      <div className="w-full flex flex-col items-center mt-[50px] lg:mt-0 lg:pt-6">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-[#34A853] flex items-center justify-center mr-2">
            <span className="text-white font-bold">BR</span>
          </div>
          <div className="text-white font-bold">ADMIN</div>
        </div>
        <div className="text-white text-xs mt-2">THE 2025 BID ROUND PORTAL</div>
      </div>

      <article className="pt-6 flex w-full justify-center items-start flex-1 overflow-y-auto">
        <div className="flex-1 overflow-y-auto py-6 px-4">
          <ul className="space-y-1">
            {routes.map((route) => {
              const isActive = path.includes(route.path);
              const Icon = isActive ? route.activeIcon : route.inactiveIcon;
              return (
                <li key={route.name}>
                  <Link
                    href={route.path}
                    onClick={close}
                    className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-md ${isActive
                      ? "bg-white text-[#34A853]"
                      : "text-white hover:bg-[#ffffff1a]"
                      }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    <span>{route.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </article>

      <div className="w-full flex justify-center pb-4">
        <div className="p-4 border-t border-[#ffffff33]">
          <div className="text-xs text-center text-white/80">
            <p className="text-[10px]">Powered by NUPRC</p>
            <p className="mt-0.5 text-[10px]">© 2023 All rights reserved</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DashboardSidebar;