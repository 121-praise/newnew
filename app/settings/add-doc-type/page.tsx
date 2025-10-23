"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';

const AddDocumentTypePage = () => {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [scope, setScope] = useState('');
  const [status, setStatus] = useState('');

  const handleBack = () => {
    router.push('/settings/doc-type');
  };

  return (
    <div className="flex flex-col w-full items-start gap-6 relative p-6">
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="flex items-center gap-2 text-gray-600 mb-6 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <h1 className="font-bold text-black text-3xl leading-[43px]">
        Add New Document Type
      </h1>

      {/* Form */}
      <div className="w-full bg-white border border-[#e4e7ec] shadow-sm rounded-xl p-6">
        {/* Name and Description Row */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Name<span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter document name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#e4e7ec] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description<span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#e4e7ec] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent"
            />
          </div>
        </div>

        {/* Scope and Status Row */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Scope<span className="text-red-600">*</span>
            </label>
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#e4e7ec] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent text-gray-500 bg-white"
            >
              <option value="">Select Scope</option>
              <option value="Company">Company</option>
              <option value="Application">Application</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Status<span className="text-red-600">*</span>
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#e4e7ec] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent text-gray-500 bg-white"
            >
              <option value="">Select Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button className="flex items-center gap-2 bg-[#0e9145] text-white px-6 py-3 rounded-lg text-sm font-medium shadow-sm hover:bg-[#0e9145]/90 transition-colors">
            <Image
              src="/assets/icons/companies/add.svg"
              alt="Add"
              width={16}
              height={16}
            />
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddDocumentTypePage;