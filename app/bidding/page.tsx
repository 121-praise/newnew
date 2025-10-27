"use client";

import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const Bidding: React.FC = () => {
  const [activeTab, setActiveTab] = useState('bidding');
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!router) {
      //console.warn("Router not yet mounted, skipping navigation setup.");
    }
  }, [router]);

  const handleTabChange = (value: string) => {
    if (value !== activeTab && router) {
      setActiveTab(value);
      router.push(`/${value}`);
    }
  };

  const handleBlockClick = (block: string) => {
    setSelectedBlock(block);
  };

  const biddingData = [
    {
      id: 1,
      sn: "1",
      applicationNo: "BR/2/2024120610351",
      companyName: "Maxfront Tech",
      block: "PPL 300/301"
    },
    {
      id: 2,
      sn: "2",
      applicationNo: "BR/2/2024120610351",
      companyName: "Maxfront Tech",
      block: "PPL 300/301"
    },
    {
      id: 3,
      sn: "3",
      applicationNo: "BR/2/2024120610351",
      companyName: "Maxfront Tech",
      block: "PPL 300/301"
    }
  ];

  const blocks = [
    "PPL-269", "PPL-270", "PPL-271", "PPL-300-C5", "PPL-301-C5",
    "PPL-269", "PPL-270", "PPL-271", "PPL-300-C5", "PPL-301-C5",
    "PPL-269", "PPL-270", "PPL-271", "PPL-300-C5", "PPL-301-C5",
    "PPL-269", "PPL-270", "PPL-271", "PPL-300-C5", "PPL-301-C5"
  ];

  // Filter or map the data based on selected block
  const displayData = selectedBlock 
    ? biddingData.map(item => ({
        ...item,
        block: selectedBlock
      }))
    : biddingData;

  return (
    <div className="flex flex-col w-full items-start gap-6 min-h-screen px-8 pt-4 pb-8 bg-white">
      <h1 className="font-bold text-black text-4xl">
        Bids
      </h1>

      {/* Tabs */}
      <div className="flex gap-3">
        <button
          onClick={() => handleTabChange('bidding')}
          className={`px-8 py-3 rounded-full text-sm font-medium transition-all ${
            activeTab === 'bidding'
              ? "bg-[#0e9145] text-white"
              : "bg-white text-gray-700 border border-gray-300"
          }`}
        >
          Bids
        </button>
        <button
          onClick={() => handleTabChange('bidding/commercial-bids')}
          className={`px-8 py-3 rounded-full text-sm font-medium transition-all ${
            activeTab === 'commercial-bids'
              ? "bg-[#0e9145] text-white"
              : "bg-white text-gray-700 border border-gray-300"
          }`}
        >
          Commercial Bids
        </button>
        <button
          onClick={() => handleTabChange('bidding/results')}
          className={`px-8 py-3 rounded-full text-sm font-medium transition-all ${
            activeTab === 'results'
              ? "bg-[#0e9145] text-white"
              : "bg-white text-gray-700 border border-gray-300"
          }`}
        >
          Results
        </button>
      </div>

      {/* Block Selection Grid */}
      <div className="w-full grid grid-cols-5 gap-3">
        {blocks.map((block, index) => (
          <div 
            key={index}
            onClick={() => handleBlockClick(block)}
            className={`flex items-center justify-between px-4 py-2.5 border rounded-md cursor-pointer transition-colors ${
              selectedBlock === block
                ? "border-[#0e9145] bg-green-50"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
          >
            <span className={`text-sm ${selectedBlock === block ? "text-[#0e9145] font-medium" : "text-gray-700"}`}>
              {block}
            </span>
            <ChevronDown className={`w-4 h-4 ${selectedBlock === block ? "text-[#0e9145]" : "text-gray-500"}`} />
          </div>
        ))}
      </div>

      {/* Selected Block Indicator */}
      {selectedBlock && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Showing results for:</span>
          <span className="px-3 py-1 bg-[#0e9145] text-white text-sm rounded-full font-medium">
            {selectedBlock}
          </span>
          <button 
            onClick={() => setSelectedBlock(null)}
            className="text-sm text-gray-600 underline hover:text-gray-800"
          >
            Clear filter
          </button>
        </div>
      )}

      {/* Data Table */}
      <div className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#0e9145]">
                <th className="text-left text-white font-semibold text-sm px-6 py-3 w-16">
                  SN
                </th>
                <th className="text-left text-white font-semibold text-sm px-6 py-3">
                  <div className="flex items-center gap-2">
                    Application Ref No
                    <Image
                      className="w-[13.3px] h-[13.3px]"
                      alt="Sort"
                      src="/assets/icons/companies/chevrons-up-down.svg"
                      width={13.3}
                      height={13.3}
                    />
                  </div>
                </th>
                <th className="text-left text-white font-semibold text-sm px-6 py-3">
                  <div className="flex items-center gap-2">
                    Company Name
                    <Image
                      className="w-[13.3px] h-[13.3px]"
                      alt="Sort"
                      src="/assets/icons/companies/chevrons-up-down.svg"
                      width={13.3}
                      height={13.3}
                    />
                  </div>
                </th>
                <th className="text-left text-white font-semibold text-sm px-6 py-3">
                  <div className="flex items-center gap-2">
                    Block
                    <Image
                      className="w-[13.3px] h-[13.3px]"
                      alt="Sort"
                      src="/assets/icons/companies/chevrons-up-down.svg"
                      width={13.3}
                      height={13.3}
                    />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {displayData.map((item, index) => (
                <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-900">
                    {item.sn}
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-900">
                    {item.applicationNo}
                  </td>
                  <td className="px-6 py-3 text-sm">
                    <Link href="/companies/company-info">
                      <span className="text-blue-600 underline hover:text-blue-800">
                        {item.companyName}
                      </span>
                    </Link>
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-900">
                    {item.block}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <span className="text-sm text-gray-600">Page 1 of 10</span>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              Previous
            </button>
            <button className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="flex items-center justify-between w-full">
        <button className="bg-[#0e9145] hover:bg-[#0d7d3c] text-white px-8 py-3 rounded-md font-medium transition-colors">
          Close/Process Current Bids
        </button>
        <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-md font-medium transition-colors">
          View Results →
        </button>
      </div>
    </div>
  );
};

export default Bidding;