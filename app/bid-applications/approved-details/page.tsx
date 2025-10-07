"use client";

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const ApplicationDetails: React.FC = () => {
  const handleBack = () => {
    window.history.back();
  };

  function handleDownloadFile(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void {
    event.preventDefault();
    // Simulate file download (replace with actual file URL if available)
    const fileUrl = "/sample-payment-proof.pdf"; // Update with actual file path or URL
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = "payment-proof.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /*const handleDownloadFile = () => {
    console.log('Download file clicked');
  };*/

  return (
    <div className="min-h-screen bg-white">
      {/* Content */}
      <main className="p-6">
        {/* Breadcrumb/Back */}
         <div className="mb-4">
          <button 
            onClick={handleBack}
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded hover:bg-[#0c7a39] transition-colors text-sm font-medium borger-gray-100 border"
          >
            <ArrowLeft size={16} />
            Back
          </button>
        </div>

        {/* Page Title */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Details - BR/2/2024120610351
        </h2>

        {/* Summary Section */}
        <div className="mb-6 w-200">
          <div className="bg-[#0e9145] text-white px-6 py-3 rounded-t-lg flex items-center justify-between">
            <h3 className="font-semibold text-base">Summary</h3>
            <p className="text-sm">Created on Nov 28, 2024, 1:30:00 PM</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-b-lg">
            <div className="divide-y divide-gray-200">
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">APPLICATION NUMBER</span>
                <span className="text-gray-700">BR/4/2024112913000</span>
              </div>
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">BLOCK</span>
                <span className="text-gray-700">PPL3016</span>
              </div>
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">COMPANY</span>
                <span className="text-gray-700">BR/4/2024112913000</span>
              </div>
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">CREATED BY</span>
                <Link href="#" className="text-[#0e9145] underline hover:text-[#0c7a39]">
                  Maxfront Test
                </Link>
              </div>
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">CURRENT STATUS</span>
                <span className="text-[#0e9145] font-medium">Payment Confirmed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Invoice Section */}
        <div className="w-200">
          <div className="bg-[#0e9145] text-white px-6 py-3 rounded-t-lg">
            <h3 className="font-semibold text-base">Invoice</h3>
          </div>
          <div className="bg-white border border-gray-200 rounded-b-lg">
            <div className="divide-y divide-gray-200">
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">ORDER ID</span>
                <span className="text-gray-700">BR/4/INV-20250610095105</span>
              </div>
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">AMOUNT</span>
                <span className="text-gray-700">$25,000.00</span>
              </div>
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">APPLIED TAX</span>
                <span className="text-gray-700">0%</span>
              </div>
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">PAYMENT PROOF</span>
                <div className="flex gap-2">
                  <button className="bg-[#0e9145] text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-[#0c7a39] transition-colors">
                    View
                  </button>
                  <button 
                    onClick={handleDownloadFile}
                    className="bg-white border border-gray-300 text-gray-700 px-4 py-1.5 rounded text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    Download File
                  </button>
                </div>
              </div>
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">PAYER NAME</span>
                <span className="text-gray-700">Maxfront Test Banks</span>
              </div>
              <div className="flex px-6 py-4">
                <span className="font-semibold text-gray-900 w-56">PAYER EMAIL</span>
                <span className="text-gray-700">maxfront@yopmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ApplicationDetails;