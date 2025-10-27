"use client";
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from "next/image";

const ManageRolePage = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [assigned, setAssigned] = useState(false);
  const router = useRouter();

  const handleBack = () => {
    router.push('/settings/users');
  };

  return (
    <div className="flex-1 px-8 py-4 bg-white">
      {/* Back Button */}
      <button onClick={handleBack} className="flex items-center gap-2 text-gray-600 mb-6 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Manage Role</h2>

      {/* Form */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        {/* First Name and Last Name Row */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              First Name<span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Last Name<span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Surname"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Assigned Checkbox */}
        <div className="mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <div
              onClick={() => setAssigned(!assigned)}
              className={`w-4 h-4 flex items-center justify-center border border-gray-300 rounded ${
                assigned ? 'bg-[#0e9145]' : ''
              }`}
            >
              {assigned && (
                <Image
                  src="/assets/icons/companies/green-tick.svg"
                  alt="Assigned"
                  className="w-3 h-3"
                  width={12}
                  height={12}
                />
              )}
            </div>
            <span className="text-sm font-medium text-gray-700">Assigned</span>
          </label>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button className="bg-[#0e9145] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0e9145]/90 transition-colors">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManageRolePage;