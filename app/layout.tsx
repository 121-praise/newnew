"use client";
import React, { JSX } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { usePathname, useRouter } from "next/navigation";
import "./globals.css";
import { persistor, store } from "@/store/store";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { Button } from "@/components/button";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

interface RootLayoutProps {
  children: React.ReactNode;
}

const LayoutContent = ({ children }: RootLayoutProps): JSX.Element => {
  const router = useRouter();
  const pathname = usePathname();

  // Exclude navbar and sidebar only for the root route (/)
  const isRootRoute = pathname === "/";

  const menuItems = [
    {
      icon: "/assets/icons/dashboard/inactive-home-icon.svg",
      label: "Dashboard",
      path: "/",
    },
    {
      icon: "/assets/icons/companies/active-companies-icon.svg",
      label: "Companies",
      path: "/companies",
    },
    {
      icon: "/assets/icons/dashboard/inactive-my-applications-icon.svg",
      label: "Bid Applications",
      path: "/bid-applications/bid-applications",
    },
    {
      icon: "/assets/icons/dashboard/inactive-bid-applications-icon.svg",
      label: "Bidding",
      path: "/bidding",
    },
    {
      icon: "/assets/icons/dashboard/inactive-invoices-icon.svg",
      label: "Invoices",
      path: "/invoices",
    },
    {
      icon: "/assets/icons/dashboard/setting-icon.svg",
      label: "System Settings",
      path: "/settings",
    },
    {
      icon: "/assets/icons/companies/feedback-icon.svg",
      label: "Feedback",
      path: "/feedback",
    },
  ];

  return (
    <div className="w-full bg-[#ffffff] flex">
      {!isRootRoute && (
        <nav className="flex flex-col h-screen w-[270px] items-start justify-between px-6 py-3 bg-[#135e35]">
          <div className="flex flex-col items-start gap-8 w-full">
            <div className="inline-flex items-center justify-center gap-4">
              <Image
                className="w-[57px] h-[57px] object-cover"
                alt="logo"
                src="/assets/icons/companies/NUPRC-logo.svg"
                width={57}
                height={57}
              />
              <div className="[font-family:'Inter',Helvetica] font-normal text-transparent text-2xl tracking-[0] leading-[32.4px] whitespace-nowrap">
                <span className="font-semibold text-[#ffffff]">BR</span>
                <span className="font-medium text-[#ffc726]">ADMIN</span>
              </div>
            </div>

            <div className="flex gap-2 flex-col items-start w-full">
              {menuItems.map((item, index) => {
                const isActive =
                  pathname === item.path ||
                  (item.path !== "/" && pathname.startsWith(item.path));

                return (
                  <Button
                    key={index}
                    onClick={() => router.push(item.path)}
                    className={`flex w-full h-auto gap-2.5 p-3 rounded-lg flex-col items-start justify-start ${
                      isActive
                        ? "bg-[#ffffff] hover:bg-[#ffffff]"
                        : "bg-transparent hover:bg-[#ffffff]/10"
                    }`}
                  >
                    <div className="flex w-full h-6 items-center gap-4">
                      <Image
                        className="w-6 h-6"
                        alt={`${item.label} icon`}
                        src={item.icon}
                        width={24}
                        height={24}
                      />
                      <div
                        className={`[font-family:'Inter',Helvetica] text-sm tracking-[0] leading-[19.6px] whitespace-nowrap ${
                          isActive
                            ? "font-semibold text-[#00751f]"
                            : "font-medium text-[#ffffff]"
                        }`}
                      >
                        {item.label}
                      </div>
                    </div>
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 w-full">
            <Image className="w-full h-px" alt="Line" src="/line.svg" width={1000} height={1} />
            <div className="inline-flex h-14 items-center justify-center p-4 flex-col gap-2.5 rounded-lg">
              <div className="w-full items-center gap-1 flex">
                <div className="inline-flex flex-col items-start justify-center gap-1">
                  <div className="[font-family:'Roboto',Helvetica] font-medium text-[#ffffff] text-sm tracking-[0] leading-[19.6px] whitespace-nowrap">
                    Powered by NUPRC
                  </div>
                  <div className="[font-family:'Inter',Helvetica] font-normal text-neutral-100 text-sm tracking-[0] leading-[22px] whitespace-nowrap">
                    © 2025. All rights reserved
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
      )}

      <div className="flex flex-col flex-1">
        {!isRootRoute && (
          <header className="w-full h-[84px] bg-[#ffffff] border-b-2 border-neutral-100 flex items-center justify-between px-8">
            <div className="[font-family:'Inter',Helvetica] font-bold text-[#135e35] text-xl tracking-[0] leading-[normal] whitespace-nowrap">
              The 2025 Bid Round Portal
            </div>
            <Image
              className="w-11 h-11"
              alt="Frame"
              src="/assets/icons/dashboard/active-profile-icon.svg"
              width={44}
              height={44}
            />
          </header>
        )}
        <div className="flex-1 p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <LayoutContent>{children}</LayoutContent>
          </PersistGate>
        </Provider>
      </body>
    </html>
  );
}