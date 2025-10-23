"use client";

import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const TechnicalEvaluation: React.FC = () => {
  const [activeTab, setActiveTab] = useState("financial-commercial");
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

  const sectionAItems = [
    { title: "Market Capitalization Treshold", action: "View" },
    { title: "Financial Viability Assurance", action: "View" },
    { title: "Pinancial Plan", action: "View" },
  ];

  const sectionBItems = [
    { title: "Environmental Sustainability and Stewardship (ESG and Social Responsibility)", action: "View" },
    { title: "Host Community Development Fund Initiative", action: "View" },
    { title: "Host Community Development Fund Initiative", action: "View" },
  ];

  type TabId =
    | "company-info"
    | "shareholders-info"
    | "directors-info"
    | "management-team"
    | "beneficial-owner-info"
    | "technical-evaluation"
    | "financial-commercial";

  const handleTabChange = (tabId: string) => {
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
    router.push(routes[tabId as TabId] || "/companies/financialcommercial"); // Default to financial-commercial if tabId is invalid
  };

  const handleBack = () => {
    router.push("/companies");
  };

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
                onClick={() => handleTabChange(tab.id)}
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

          {/* Right Container - Content Sections */}
          <div className="lg:col-span-2 space-y-6">
            {/* Section A */}
            <div>
              <h4 className="[font-family:'Inter',Helvetica] font-semibold text-[#090a0b] text-lg mb-4">
                All Requirements
              </h4>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="mb-4">
                  <span className="[font-family:'Inter',Helvetica] font-normal text-[#6b7280] text-sm">
                    Documents
                  </span>
                  <hr className="border-t border-gray-200 mt-2" />
                </div>
                <div className="space-y-0">
                  {sectionAItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
                      <span className="[font-family:'Inter',Helvetica] font-normal text-[#374151] text-[15px] flex-1 mr-4">
                        {item.title}
                      </span>
                      <span className="text-[#0e9145] text-sm underline cursor-pointer hover:text-[#0c7d3e] [font-family:'Inter',Helvetica] font-medium">
                        View
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section B */}
            <div>
              <h4 className="[font-family:'Inter',Helvetica] font-semibold text-[#090a0b] text-lg mb-4">
                Section B: Health, Safety, Environment, Sustainability and Community Evaluation Requirements
              </h4>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="mb-4">
                  <span className="[font-family:'Inter',Helvetica] font-normal text-[#6b7280] text-sm">
                    Documents
                  </span>
                  <hr className="border-t border-gray-200 mt-2" />
                </div>
                <div className="space-y-0">
                  {sectionBItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
                      <span className="[font-family:'Inter',Helvetica] font-normal text-[#374151] text-[15px] flex-1 mr-4">
                        {item.title}
                      </span>
                      <span className="text-[#0e9145] text-sm underline cursor-pointer hover:text-[#0c7d3e] [font-family:'Inter',Helvetica] font-medium">
                        View
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TechnicalEvaluation;