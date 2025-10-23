"use client";

import React, { useState } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/Table";
import Image from "next/image";

const ShareholdersInfo: React.FC = () => {
  const [activeTab, setActiveTab] = useState("shareholders-info");
  const router = useRouter();

  const tabs = [
    { id: "company-info", label: "Company Info" },
    { id: "shareholders-info", label: "Shareholders Info" },
    { id: "directors-info", label: "Directors Info" },
    { id: "management-team", label: "Management Team" },
    { id: "beneficial-owner-info", label: "Beneficial Owner Info" },
    { id: "technical-evaluation", label: "Technical Evaluation" },
    { id: "financial-commercial", label: "Financial/Commercial" },
  ];

  type TabId =
    | "company-info"
    | "shareholders-info"
    | "directors-info"
    | "management-team"
    | "beneficial-owner-info"
    | "technical-evaluation"
    | "financial-commercial";

  const handleTabChange = (tabId: TabId) => {
    // Define routes for each tab
    const routes: Record<TabId, string> = {
      "company-info": "/companies/company-info",
      "shareholders-info": "/companies/shareholdersinfo",
      "directors-info": "/companies/directorsinfo",
      "management-team": "/companies/managementteam",
      "beneficial-owner-info": "/companies/beneficialownerinfo",
      "technical-evaluation": "/companies/techevaluation",
      "financial-commercial": "/companies/financialcommercial",
    };
    // Redirect to the corresponding route
    router.push(routes[tabId]);
  };

  const handleBack = () => {
    router.push("/companies");
  };

  const shareholders = [
    {
      id: 1,
      sn: "1",
      firstName: "Obafemi",
      lastName: "Michael",
      totalAsset: "34,545,345",
      bankBalance: "34,545,345",
      totalLiabilities: "344,534",
      share: "4%",
    },
    {
      id: 2,
      sn: "2",
      firstName: "Obafemi",
      lastName: "Michael",
      totalAsset: "34,545,345",
      bankBalance: "34,545,345",
      totalLiabilities: "344,534",
      share: "4%",
    },
    {
      id: 3,
      sn: "3",
      firstName: "Obafemi",
      lastName: "Michael",
      totalAsset: "34,545,345",
      bankBalance: "34,545,345",
      totalLiabilities: "344,534",
      share: "4%",
    },
    {
      id: 4,
      sn: "4",
      firstName: "Obafemi",
      lastName: "Michael",
      totalAsset: "34,545,345",
      bankBalance: "34,545,345",
      totalLiabilities: "344,534",
      share: "4%",
    },
    {
      id: 5,
      sn: "5",
      firstName: "Obafemi",
      lastName: "Michael",
      totalAsset: "34,545,345",
      bankBalance: "34,545,345",
      totalLiabilities: "344,534",
      share: "4%",
    },
  ];

  return (
    <>
      {/* Back Button */}
      <div className="mb-3 p-6 pb-0">
        <button
          onClick={handleBack}
          className="flex items-center text-gray-600 bg-white px-3 py-2 rounded-md border border-gray-200"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Companies
        </button>
      </div>

      {/* Company Name */}
      <div className="px-6">
        <h1 className="[font-family:'Inter',Helvetica] font-bold text-black text-4xl text-[32px] tracking-[0] leading-[43.2px] mb-6">
          Maxfront Tech
        </h1>

        {/* Tabs Navigation */}
        <div className="w-full mb-6">
          <div className="flex gap-2 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id as TabId)}
                className={`px-4 py-2 rounded-full border text-sm transition-colors [font-family:'Inter',Helvetica] ${
                  activeTab === tab.id
                    ? "bg-[#0e9145] text-white border-[#0e9145]"
                    : "bg-transparent text-gray-600 border-gray-200 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content - Grid Layout */}
      <div className="flex-1 p-6 pt-0 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          {/* Left Container - Consortium Section */}
          <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 p-4 h-90 w-90">
            <h3 className="font-semibold text-gray-800 text-base mb-1 [font-family:'Inter',Helvetica]">
              Consortium
            </h3>
            <p className="text-sm text-gray-600 mb-3 [font-family:'Inter',Helvetica]">
              All registered companies
            </p>
            <hr className="border-t border-gray-300 mb-3" />
            <div className="space-y-3">
              <div className="flex items-center">
                <Image
                  src="/assets/icons/companies/Group 3.svg"
                  alt="Active"
                  width={12}
                  height={12}
                  className="w-3 h-3 mr-3"
                />
                <span className="font-medium text-gray-800 text-semibold [font-family:'Inter',Helvetica]">
                  Maxfront Tech Banks
                </span>
              </div>
              <hr className="border-t border-gray-300" />
              <div className="flex items-center text-gray-600">
                <Image
                  src="/assets/icons/companies/Group 1.svg"
                  alt="Inactive"
                  width={12}
                  height={12}
                  className="w-3 h-3 mr-3"
                />
                <span className="text-semibold [font-family:'Inter',Helvetica]">
                  Frontmax Integrated Limited
                </span>
              </div>
              <hr className="border-t border-gray-300" />
              <div className="flex items-center text-gray-600">
                <Image
                  src="/assets/icons/companies/Group 1.svg"
                  alt="Inactive"
                  width={12}
                  height={12}
                  className="w-3 h-3 mr-3"
                />
                <span className="text-semibold [font-family:'Inter',Helvetica]">
                  3rd-eye Integrated Oil Limited
                </span>
              </div>
            </div>
          </div>

          {/* Right Container - Table */}
          <div className="lg:col-span-2">
            <Card className="w-full bg-white border-[#e4e7ec] shadow-shadow-sm rounded-xl overflow-hidden h-115">
              <CardContent className="p-0 h-full flex flex-col">
                <div className="flex-1 overflow-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[#0e9145] border-b-[1.11px] border-[#d2d6db] hover:bg-[#0e9145] ">
                        <TableHead className="text-white font-semibold text-sm w-12 pl-4 pr-2.5 py-5">
                          SN
                        </TableHead>
                        <TableHead className="text-white font-semibold text-sm w-[130px] pl-4 pr-2.5 py-2">
                          <div className="flex items-center gap-1.5">
                            First Name
                            <Image
                              className="w-[13.3px] h-[13.3px]"
                              alt="Sort"
                              src="/assets/icons/companies/chevrons-up-down.svg"
                              width={13}
                              height={13}
                            />
                          </div>
                        </TableHead>
                        <TableHead className="text-white font-semibold text-sm w-[130px] pr-2.5 py-2">
                          <div className="flex items-center gap-1.5">
                            Last Name
                            <Image
                              className="w-[13.3px] h-[13.3px]"
                              alt="Sort"
                              src="/assets/icons/companies/chevrons-up-down.svg"
                              width={13}
                              height={13}
                            />
                          </div>
                        </TableHead>
                        <TableHead className="text-white font-semibold text-sm w-[140px] pr-2.5 py-2">
                          <div className="flex items-center gap-1.5">
                            Total Asset
                            <Image
                              className="w-[13.3px] h-[13.3px]"
                              alt="Sort"
                              src="/assets/icons/companies/chevrons-up-down.svg"
                              width={13}
                              height={13}
                            />
                          </div>
                        </TableHead>
                        <TableHead className="text-white font-semibold text-sm w-[140px] pr-2.5 py-2">
                          <div className="flex items-center gap-1.5">
                            Bank Balance
                            <Image
                              className="w-[13.3px] h-[13.3px]"
                              alt="Sort"
                              src="/assets/icons/companies/chevrons-up-down.svg"
                              width={13}
                              height={13}
                            />
                          </div>
                        </TableHead>
                        <TableHead className="text-white font-semibold text-sm w-[150px] pr-2.5 py-2">
                          <div className="flex items-center gap-1.5">
                            Total Liabilities
                            <Image
                              className="w-[13.3px] h-[13.3px]"
                              alt="Sort"
                              src="/assets/icons/companies/chevrons-up-down.svg"
                              width={13}
                              height={13}
                            />
                          </div>
                        </TableHead>
                        <TableHead className="text-white font-semibold text-sm w-[100px] pr-2.5 py-2">
                          <div className="flex items-center gap-1.5">
                            Share
                            <Image
                              className="w-[13.3px] h-[13.3px]"
                              alt="Sort"
                              src="/assets/icons/companies/chevrons-up-down.svg"
                              width={13}
                              height={13}
                            />
                          </div>
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {shareholders.map((shareholder, index) => (
                        <TableRow key={shareholder.id} className="border-b-[1.11px] border-[#d2d6db]">
                          <TableCell className="pl-4 pr-2.5 py-3.5">
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15.5px]">
                              {shareholder.sn}
                            </span>
                          </TableCell>
                          <TableCell className="pl-4 pr-2.5 py-1.5">
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15.5px]">
                              {shareholder.firstName}
                            </span>
                          </TableCell>
                          <TableCell className="pr-2.5 py-1.5">
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15.5px]">
                              {shareholder.lastName}
                            </span>
                          </TableCell>
                          <TableCell className="px-2.5 py-1.5">
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15px]">
                              {shareholder.totalAsset}
                            </span>
                          </TableCell>
                          <TableCell className="px-2.5 py-1.5">
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15px]">
                              {shareholder.bankBalance}
                            </span>
                          </TableCell>
                          <TableCell className="px-2.5 py-1.5">
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15px]">
                              {shareholder.totalLiabilities}
                            </span>
                          </TableCell>
                          <TableCell className="px-2.5 py-1.5">
                            <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15px]">
                              {shareholder.share}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex items-center justify-between pt-3 pb-4 px-6 border-t border-[#e4e7ec]">
                  <span className="text-sm text-gray-600">Page 1 of 10</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShareholdersInfo;