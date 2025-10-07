"use client";

import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

const MyCompanyInfo: React.FC = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    registrationNumber: '',
    taxIdNumber: '',
    companyType: '',
    officeAddress: '',
    phoneNumber: '',
    email: '',
    registrationDate: ''
  });

  const handleBack = () => {
    // 
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveChanges = () => {
    //
  };

  return (
    <div className="flex flex-col w-full items-start gap-4 relative max-h-screen overflow-hidden">
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md border border-gray-300 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 text-gray-600" />
        <span className="font-normal text-gray-600 text-sm">
          Back
        </span>
      </button>

      {/* Header */}
      <div className="w-full">
        <h1 className="font-bold text-black text-2xl">
          My Company Info
        </h1>
      </div>

      {/* Main Content */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
        {/* Left Side - Form Container */}
        <div className="w-full bg-white rounded-xl border border-gray-200 p-4 overflow-y-auto">
          <h2 className="font-semibold text-black text-base mb-4">
            Fill out your company's information
          </h2>

          <div className="flex flex-col gap-3">
            {/* Row 1: Company Name & Registration Number */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="font-medium text-gray-700 text-xs block mb-1">
                  Company Name<span className="text-red-500">*</span>
                </label>
                <input
                  placeholder="Company's name"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-green-500 focus:border-green-500 outline-none placeholder-gray-500"
                />
              </div>
              <div>
                <label className="font-medium text-gray-700 text-xs block mb-1">
                  Registration Number<span className="text-red-500">*</span>
                </label>
                <select
                  onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-green-500 focus:border-green-500 outline-none text-gray-500"
                >
                  <option value="">Select</option>
                  <option value="rc001">RC001</option>
                  <option value="rc002">RC002</option>
                </select>
              </div>
            </div>

            {/* Row 2: Tax ID & Company Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="font-medium text-gray-700 text-xs block mb-1">
                  Tax Identification No<span className="text-red-500">*</span>
                </label>
                <select
                  onChange={(e) => handleInputChange('taxIdNumber', e.target.value)}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-green-500 focus:border-green-500 outline-none text-gray-500"
                >
                  <option value="">Select</option>
                  <option value="tin001">TIN001</option>
                  <option value="tin002">TIN002</option>
                </select>
              </div>
              <div>
                <label className="font-medium text-gray-700 text-xs block mb-1">
                  Company Type<span className="text-red-500">*</span>
                </label>
                <select
                  onChange={(e) => handleInputChange('companyType', e.target.value)}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-green-500 focus:border-green-500 outline-none text-gray-500"
                >
                  <option value="">Select</option>
                  <option value="single">Single</option>
                  <option value="consortium">Consortium</option>
                  <option value="joint-venture">Joint Venture</option>
                </select>
              </div>
            </div>

            {/* Office Address */}
            <div>
              <label className="font-medium text-gray-700 text-xs block mb-1">
                Office Address<span className="text-red-500">*</span>
              </label>
              <textarea
                placeholder="Enter office address"
                rows={2}
                value={formData.officeAddress}
                onChange={(e) => handleInputChange('officeAddress', e.target.value)}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-green-500 focus:border-green-500 resize-none outline-none placeholder-gray-500"
              />
            </div>

            {/* Row 3: Phone, Email, Registration Date */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="font-medium text-gray-700 text-xs block mb-1">
                  Phone Number<span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phoneNumber}
                  onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-green-500 focus:border-green-500 outline-none placeholder-gray-500"
                />
              </div>
              <div>
                <label className="font-medium text-gray-700 text-xs block mb-1">
                  Email<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Name@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-green-500 focus:border-green-500 outline-none placeholder-gray-500"
                />
              </div>
              <div>
                <label className="font-medium text-gray-700 text-xs block mb-1">
                  Registration Date<span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="MM/DD/YYYY"
                    value={formData.registrationDate}
                    onChange={(e) => handleInputChange('registrationDate', e.target.value)}
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-green-500 focus:border-green-500 pr-8 outline-none placeholder-gray-500"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Upload Documents Container */}
        <div className="w-full bg-white rounded-xl border border-gray-200 p-4 overflow-y-auto">
          <h2 className="font-semibold text-black text-base mb-3">
            Upload Documents
          </h2>

          {/* Instructions */}
          <div className="flex items-center gap-2 p-2 bg-green-50 border border-green-200 mb-3">
            <div className="w-4 h-4 flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <circle cx="12" cy="12" r="10" fill="#0e9145"/>
                <path d="M12 16v-4m0-4h.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-normal text-green-700 text-xs">
              File size must NOT exceed 2MB and file types MUST be PDF
            </span>
          </div>

          {/* Document Upload Fields */}
          <div className="flex flex-col gap-2">
            {/* Certificate of Incorporation */}
            <div>
              <label className="font-medium text-gray-700 text-xs block mb-1">
                Certificate of Incorporation
              </label>
              <div className="flex items-stretch bg-gray-50 border border-gray-300 rounded-lg overflow-hidden">
                <button
                  className="px-3 py-2 bg-gray-50 border-r border-[#0e9145] text-[#0e9145] text-xs hover:bg-green-50 cursor-pointer rounded-l-lg"
                >
                  Choose File
                </button>
                <span className="font-normal text-gray-500 text-sm flex-1 px-2 py-2 flex items-center justify-center">
                  No File Chosen
                </span>
                <button
                  className="px-3 py-2 bg-[#0e9145] hover:bg-[#0e9145]/90 text-white text-xs border-none cursor-pointer rounded-r-lg"
                >
                  View
                </button>
              </div>
            </div>

            {/* Form CAC 02 Registration Document */}
            <div>
              <label className="font-medium text-gray-700 text-xs block mb-1">
                Form CAC 02 Registration Document
              </label>
              <div className="flex items-stretch bg-gray-50 border border-gray-300 rounded-lg overflow-hidden">
                <button
                  className="px-3 py-2 bg-gray-50 border-r border-[#0e9145] text-[#0e9145] text-xs hover:bg-green-50 cursor-pointer rounded-l-lg"
                >
                  Choose File
                </button>
                <span className="font-normal text-gray-500 text-sm flex-1 px-2 py-2 flex items-center justify-center">
                  No File Chosen
                </span>
                <button
                  className="px-3 py-2 bg-[#0e9145] hover:bg-[#0e9145]/90 text-white text-xs border-none cursor-pointer rounded-r-lg"
                >
                  View
                </button>
              </div>
            </div>

            {/* TIN Registration Document */}
            <div>
              <label className="font-medium text-gray-700 text-xs block mb-1">
                TIN Registration Document
              </label>
              <div className="flex items-stretch bg-gray-50 border border-gray-300 rounded-lg overflow-hidden">
                <button
                  className="px-3 py-2 bg-gray-50 border-r border-[#0e9145] text-[#0e9145] text-xs hover:bg-green-50 cursor-pointer rounded-l-lg"
                >
                  Choose File
                </button>
                <span className="font-normal text-gray-500 text-sm flex-1 px-2 py-2 flex items-center justify-center">
                  No File Chosen
                </span>
                <button
                  className="px-3 py-2 bg-[#0e9145] hover:bg-[#0e9145]/90 text-white text-xs border-none cursor-pointer rounded-r-lg"
                >
                  View
                </button>
              </div>
            </div>

            {/* Organization's Chart */}
            <div>
              <label className="font-medium text-gray-700 text-xs block mb-1">
                Organization's Chart
              </label>
              <div className="flex items-stretch bg-gray-50 border border-gray-300 rounded-lg overflow-hidden">
                <button
                  className="px-3 py-2 bg-gray-50 border-r border-[#0e9145] text-[#0e9145] text-xs hover:bg-green-50 cursor-pointer rounded-l-lg"
                >
                  Choose File
                </button>
                <span className="font-normal text-gray-500 text-sm flex-1 px-2 py-2 flex items-center justify-center">
                  No File Chosen
                </span>
              </div>
            </div>

            {/* Evidence of Solvency */}
            <div>
              <label className="font-medium text-gray-700 text-xs block mb-1">
                Evidence of Solvency
              </label>
              <div className="flex items-stretch bg-gray-50 border border-gray-300 rounded-lg overflow-hidden">
                <button
                  className="px-3 py-2 bg-gray-50 border-r border-[#0e9145] text-[#0e9145] text-xs hover:bg-green-50 cursor-pointer rounded-l-lg"
                >
                  Choose File
                </button>
                <span className="font-normal text-gray-500 text-sm flex-1 px-2 py-2 flex items-center justify-center">
                  No File Chosen
                </span>
              </div>
            </div>

            {/* Memorandum & Articles Of Association */}
            <div>
              <label className="font-medium text-gray-700 text-xs block mb-1">
                Memorandum & Articles Of Association
              </label>
              <div className="flex items-stretch bg-gray-50 border border-gray-300 rounded-lg overflow-hidden">
                <button
                  className="px-3 py-2 bg-gray-50 border-r border-[#0e9145] text-[#0e9145] text-xs hover:bg-green-50 cursor-pointer rounded-l-lg"
                >
                  Choose File
                </button>
                <span className="font-normal text-gray-500 text-sm flex-1 px-2 py-2 flex items-center justify-center">
                  No File Chosen
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Save Changes Button - Outside containers, aligned right */}
      <div className="w-full flex justify-end pt-2">
        <button
          onClick={handleSaveChanges}
          className="px-6 py-2 bg-[#0e9145] hover:bg-[#0e9145]/90 text-white rounded-lg text-sm border-none cursor-pointer"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default MyCompanyInfo;