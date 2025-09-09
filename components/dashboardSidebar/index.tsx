"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ActiveHomeIcon from "../../public/assets/icons/dashboard/active-home-icon.svg";
import InactiveHomeIcon from "../../public/assets/icons/dashboard/inactive-home-icon.svg";
import ActiveMyApplicationsIcon from "../../public/assets/icons/dashboard/active-my-applications-icon.svg";
import InactiveMyApplicationsIcon from "../../public/assets/icons/dashboard/inactive-my-applications-icon.svg";
import ActiveInvoicesIcon from "../../public/assets/icons/dashboard/active-invoices-icon.svg";
import InactiveInvoicesIcon from "../../public/assets/icons/dashboard/inactive-invoices-icon.svg";
import ActiveProfileIcon from "../../public/assets/icons/dashboard/active-profile-icon.svg";
import InactiveProfileIcon from "../../public/assets/icons/dashboard/inactive-profile-icon.svg";
import ActiveBidApplicationsIcon from "../../public/assets/icons/dashboard/active-bid-applications-icon.svg";
import InactiveBidApplicationsIcon from "../../public/assets/icons/dashboard/inactive-bid-applications-icon.svg";
import ActiveDataPurchasesIcon from "../../public/assets/icons/dashboard/active-data-purchases.icon.svg";
import InactiveDataPurchasesIcon from "../../public/assets/icons/dashboard/inactive-data-purchases.svg";
import Logo from "../../public/assets/icons/dashboard/logo.svg";
import React from "react";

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
      id: 1,
      path: "/Dashboard/home",
      name: "Dashboard",
      icon: InactiveHomeIcon,
      activeIcon: ActiveHomeIcon,
    },
    {
      id: 2,
      path: "/Dashboard/my-applications",
      name: "My Applications",
      icon: InactiveMyApplicationsIcon,
      activeIcon: ActiveMyApplicationsIcon,
    },
    {
      id: 3,
      path: "/Dashboard/invoices-and-payments",
      name: "Invoices & Payments",
      icon: InactiveInvoicesIcon,
      activeIcon: ActiveInvoicesIcon
    },
    {
      id: 4,
      path: "/Dashboard/data-purchases",
      name: "My Data Purchases",
      icon: InactiveDataPurchasesIcon,
      activeIcon: ActiveDataPurchasesIcon,
    },
    {
      id: 5,
      path: "/Dashboard/bid-applications",
      name: "Bid Applications",
      icon: InactiveBidApplicationsIcon,
      activeIcon: ActiveBidApplicationsIcon,
    },
    {
      id: 6,
      path: "/Dashboard/my-profile",
      name: "My Profile",
      icon: InactiveProfileIcon,
      activeIcon: ActiveProfileIcon,
    },
  ];

  return (
    <nav
    id="dashboard-sidebar"
    className={`
      fixed top-0 left-0 h-screen w-64 z-50 transform transition-transform duration-300
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
      lg:relative lg:translate-x-0
      flex flex-col justify-between
    `}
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

  <div className="w-full flex justify-center mt-[50px] lg:mt-0 lg:pt-6">
    <Logo />
  </div>

  <article className="pt-10 flex w-full justify-center items-start flex-1 overflow-y-auto">
    <ul className="w-[290px] px-5">
      {routes.map((route) => {
        const isActive = path === route.path;
        const Icon = isActive ? route.activeIcon : route.icon;
        return (
          <li
            key={route.id}
            className={`${isActive ? "bg-white" : "bg-transparent"} w-full h-[48px] rounded-[8px] mb-3`}
          >
            <Link
              href={route.path}
              onClick={close}
              className="flex flex-row justify-start items-center px-3 h-full"
            >
              <Icon />
              <span
                className={`ml-3 ${
                  isActive ? "text-[#00751F]" : "text-white"
                }`}
              >
                {route.name}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  </article>

  <div className="w-full flex justify-center pb-6">
    <div className="border-t border-[#E5E5E5] pt-2 text-center">
      <h1 className="text-[#F5F5F5] text-[14px] font-[500]">
        Powered by NUPRC
      </h1>
      <h1 className="text-[#F5F5F5] text-[14px] font-[400]">
        © 2025. All rights reserved
      </h1>
    </div>
  </div>
</nav>

  );
};

export default DashboardSidebar;
