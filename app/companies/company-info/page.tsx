"use client";

import React, { useState } from 'react';
import { ArrowLeft, Edit } from 'lucide-react';
import { Button } from "@/components/button";
import { useRouter } from "next/navigation";

const CompanyInfo: React.FC = () => {
  const [activeTab, setActiveTab] = useState('company-info');
  const router = useRouter();

  const tabs = [
    { id: 'company-info', label: 'Company Info' },
    { id: 'shareholders-info', label: 'Shareholders Info' },
    { id: 'directors-info', label: 'Directors Info' },
    { id: 'management-team', label: 'Management Team' },
    { id: 'beneficial-owner-info', label: 'Beneficial Owner Info' },
    { id: 'technical-evaluation', label: 'Technical Evaluation' },
    { id: 'financial-commercial', label: 'Financial/Commercial' },
  ];

  const handleBack = () => {
    router.push('/companies');
  };

  const handleEdit = () => {
    router.push('/companies/my-company-info');
  };

  const handleViewUsers = () => {
    router.push('/companies/company-users');
  };

  type TabId =
    | "company-info"
    | "shareholders-info"
    | "directors-info"
    | "management-team"
    | "beneficial-owner-info"
    | "technical-evaluation"
    | "financial-commercial";

  const handleTabChange = (tabId: TabId) => {
    setActiveTab(tabId);
    const routes: Record<TabId, string> = {
      "company-info": "/companies/company-info",
      "shareholders-info": "/companies/shareholdersinfo",
      "directors-info": "/companies/directorsinfo",
      "management-team": "/companies/managementteam",
      "beneficial-owner-info": "/companies/beneficialownerinfo",
      "technical-evaluation": "/companies/techevaluation",
      "financial-commercial": "/companies/financialcommercial",
    };
    router.push(routes[tabId]);
  };

  return (
    <div className="flex flex-col w-full items-start gap-6 relative">
      {/* Back Button */}
      <div className="mb-3 p-6 pb-0">
        <button
          onClick={handleBack}
          className="flex items-center text-gray-600 bg-white px-3 py-2 rounded-md border border-gray-200 [font-family:'Inter',Helvetica] text-sm"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Companies
        </button>
      </div>

      {/* Company Name */}
      <div className="px-6">
        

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

      
      <div className="flex items-center justify-between w-full px-6 mb-4">
        <h1 className="[font-family:'Inter',Helvetica] font-bold text-4xl text-black  tracking-[0] leading-[43.2px]">
          Company Info
        </h1>
        <Button
          onClick={handleEdit}
          className="flex items-center gap-2 bg-[#0e9145] hover:bg-[#0e9145]/90 text-white px-12 py-5 w-20"
        >
          <Edit className="w-50 h-4" />
          Edit
        </Button>
      </div>

      {/* Company Information Grid */}
      <div className="w-full bg-white rounded-lg border border-[#e4e7ec] p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          
          <div className="grid grid-cols-2 gap-x-6">
            <div>
              <label className="[font-family:'Inter',Helvetica] font-medium text-gray-600 text-sm">
                Company Name:
              </label>
              <div className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-base mt-1">
                Maxfront Technologies Limited
              </div>
            </div>
            <div>
              <label className="[font-family:'Inter',Helvetica] font-medium text-gray-600 text-sm">
                Registration Number:
              </label>
              <div className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-base mt-1">
                12345
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6">
            <div>
              <label className="[font-family:'Inter',Helvetica] font-medium text-gray-600 text-sm">
                Tax Identification Number (TIN)
              </label>
              <div className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-base mt-1">
                67875368
              </div>
            </div>
            <div>
              <label className="[font-family:'Inter',Helvetica] font-medium text-gray-600 text-sm">
                Companys Type:
              </label>
              <div className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-base mt-1">
                Consortium
              </div>
            </div>
          </div>

          
          <div className="grid grid-cols-2 gap-x-6">
            <div>
              <label className="[font-family:'Inter',Helvetica] font-medium text-gray-600 text-sm">
                Phone Number:
              </label>
              <div className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-base mt-1">
                08032533444
              </div>
            </div>
            <div>
              <label className="[font-family:'Inter',Helvetica] font-medium text-gray-600 text-sm">
                Email address:
              </label>
              <div className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-base mt-1">
                maxfront20@yvomail.com
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6">
            <div>
              <label className="[font-family:'Inter',Helvetica] font-medium text-gray-600 text-sm">
                Contact address:
              </label>
              <div className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-base mt-1">
                910, Covenant Gardens, Utimko Road, Lekagile, Kogi
              </div>
            </div>
            <div>
             
            </div>
          </div>

          
          <div className="grid grid-cols-2 gap-x-6">
            <div>
              <label className="[font-family:'Inter',Helvetica] font-medium text-gray-600 text-sm">
                Registration Date:
              </label>
              <div className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-base mt-1">
                May 10, 2024 6:27 PM
              </div>
            </div>
            <div>
              <label className="[font-family:'Inter',Helvetica] font-medium text-gray-600 text-sm">
                Company Users
              </label>
              <div className="flex items-center gap-3 mt-1">
                <span className="[font-family:'Inter',Helvetica] font-normal text-gray-900 text-base">
                  5
                </span>
                <Button
                  variant="outline"
                  onClick={handleViewUsers}
                  className="bg-[#0e9145] text-white border-[#0e9145] hover:bg-[#0e9145]/90 px-3 py-1 text-sm h-auto"
                >
                  View
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyInfo;