"use client";
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

type AccessKeys = 'approveRequest' | 'adminBid' | 'bidRounds' | 'modifyBasis' | 'modifyTeams' | 'viewCompanies' | 'viewApplications' | 'viewInvoices';

const ManageRolePage = () => {
  const [roleName, setRoleName] = useState('');
  const [selectedAccess, setSelectedAccess] = useState({
    approveRequest: false,
    adminBid: false,
    bidRounds: false,
    modifyBasis: false,
    modifyTeams: false,
    viewCompanies: false,
    viewApplications: false,
    viewInvoices: false
  });

  const handleCheckboxChange = (field: AccessKeys) => {
    setSelectedAccess({
      ...selectedAccess,
      [field]: !selectedAccess[field]
    });
  };

  const handleSubmit = () => {
    // TODO: Implement submit logic
    // Role Name: roleName
    // Selected Access: selectedAccess
  };

  const handleBack = () => {
    // TODO: Navigate back to /settings/roles
  };

  return (
    <div className="flex-1 px-8 py-4 bg-white">
      {/* Back Button */}
      <button
        onClick={handleBack}
        className="flex items-center gap-2 text-gray-600 mb-6 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Manage Role</h2>

      {/* Form */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        {/* Role Name Field */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Role Name<span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter Role Name Here"
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent"
          />
        </div>

        {/* Choose Role Access Section */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Choose Role Access
          </label>
          
          <div className="space-y-3">
            {/* Approve Request */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => handleCheckboxChange('approveRequest')}
                className={`w-4 h-4 flex items-center justify-center border-2 rounded ${
                  selectedAccess.approveRequest ? 'bg-[#0e9145] border-[#0e9145]' : 'border-gray-300'
                }`}
              >
                {selectedAccess.approveRequest && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-700">Approve Request</span>
            </label>

            {/* AdminBid */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => handleCheckboxChange('adminBid')}
                className={`w-4 h-4 flex items-center justify-center border-2 rounded ${
                  selectedAccess.adminBid ? 'bg-[#0e9145] border-[#0e9145]' : 'border-gray-300'
                }`}
              >
                {selectedAccess.adminBid && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-700">AdminBid</span>
            </label>

            {/* Bid Rounds */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => handleCheckboxChange('bidRounds')}
                className={`w-4 h-4 flex items-center justify-center border-2 rounded ${
                  selectedAccess.bidRounds ? 'bg-[#0e9145] border-[#0e9145]' : 'border-gray-300'
                }`}
              >
                {selectedAccess.bidRounds && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-700">Bid Rounds</span>
            </label>

            {/* Modify Basis */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => handleCheckboxChange('modifyBasis')}
                className={`w-4 h-4 flex items-center justify-center border-2 rounded ${
                  selectedAccess.modifyBasis ? 'bg-[#0e9145] border-[#0e9145]' : 'border-gray-300'
                }`}
              >
                {selectedAccess.modifyBasis && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-700">Modify Basis</span>
            </label>

            {/* Modify Teams */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => handleCheckboxChange('modifyTeams')}
                className={`w-4 h-4 flex items-center justify-center border-2 rounded ${
                  selectedAccess.modifyTeams ? 'bg-[#0e9145] border-[#0e9145]' : 'border-gray-300'
                }`}
              >
                {selectedAccess.modifyTeams && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-700">Modify Teams</span>
            </label>

            {/* View Companies */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => handleCheckboxChange('viewCompanies')}
                className={`w-4 h-4 flex items-center justify-center border-2 rounded ${
                  selectedAccess.viewCompanies ? 'bg-[#0e9145] border-[#0e9145]' : 'border-gray-300'
                }`}
              >
                {selectedAccess.viewCompanies && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-700">View Companies</span>
            </label>

            {/* View Applications */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => handleCheckboxChange('viewApplications')}
                className={`w-4 h-4 flex items-center justify-center border-2 rounded ${
                  selectedAccess.viewApplications ? 'bg-[#0e9145] border-[#0e9145]' : 'border-gray-300'
                }`}
              >
                {selectedAccess.viewApplications && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-700">View Applications</span>
            </label>

            {/* View Invoices */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => handleCheckboxChange('viewInvoices')}
                className={`w-4 h-4 flex items-center justify-center border-2 rounded ${
                  selectedAccess.viewInvoices ? 'bg-[#0e9145] border-[#0e9145]' : 'border-gray-300'
                }`}
              >
                {selectedAccess.viewInvoices && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-700">View Invoices</span>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-[#0e9145] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0e9145]/90 transition-colors"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManageRolePage;