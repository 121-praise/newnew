"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const DocumentTypePage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('doc-type');

  const [documents] = useState([
    { 
      id: 1, 
      name: 'CAC', 
      description: 'CAC Documents', 
      scope: 'Company'
    },
    { 
      id: 2, 
      name: 'Technical Bid Document', 
      description: 'Must be submitted based on the Criteria for Bid Evaluation', 
      scope: 'Application'
    },
    { 
      id: 3, 
      name: 'Bid Guarantee (Must be Encrypted)', 
      description: 'Bid Round Guarantee Submitted Must be Encrypted', 
      scope: 'Application'
    }
  ]);

  const tabs = [
    { id: 'countries', label: 'Countries', path: '/settings' },
    { id: 'category', label: 'category', path: '/settings/category' },
    { id: 'schedules', label: 'Schedules', path: '/settings/schedules' },
    { id: 'announcements', label: 'Announcements', path: '/settings/announcements' },
    { id: 'onboard-users', label: 'Onboard Users', path: '/settings/onboard-users' },
    { id: 'users', label: 'Users', path: '/settings/users' },
    { id: 'doc-type', label: 'Doc Type', path: '/settings/doc-type' },
    { id: 'roles', label: 'Roles', path: '/settings/roles' },
    { id: 'blocks', label: 'Blocks', path: '/settings/blocks' }
  ];

  const handleTabClick = (tab: { id: string; path: string }) => {
    setActiveTab(tab.id);
    router.push(tab.path);
  };

  const handleAddDocumentType = () => {
    router.push('/settings/add-doc-type');
  };

  return (
    <div className="flex flex-col w-full items-start gap-6 relative p-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-3 mb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab)}
            className={`px-6 py-3 rounded-full text-sm border font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-[#0e9145] text-white border-[#0e9145]'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <h1 className="font-bold text-black text-3xl leading-[43px]">
          Document Type
        </h1>
        <button onClick={handleAddDocumentType} className="flex items-center gap-2 bg-[#0e9145] text-white px-6 py-3 rounded-lg text-sm font-medium shadow-sm">
          <Image
            src="/assets/icons/companies/add.svg"
            alt="Add"
            width={16}
            height={16}
          />
          Add Document Type
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6">
        <div className="relative">
          <select className="appearance-none px-4 py-2 pr-10 border border-[#e4e7ec] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] bg-white">
            <option>Filter by Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <Image
            src="/assets/icons/companies/chevrons-up-down.svg"
            alt="Sort"
            width={12}
            height={12}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
          />
        </div>

        <input
          type="text"
          placeholder="Filter"
          className="px-4 py-2 border border-[#e4e7ec] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145]"
        />
      </div>

      {/* Table */}
      <div className="w-full bg-white border border-[#e4e7ec] shadow-sm rounded-xl overflow-hidden relative">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0e9145] text-white">
              {['SN', 'Name', 'Description', 'Scope', 'Actions'].map((header, idx) => (
                <th
                  key={idx}
                  className={`${idx === 0 ? 'pl-6' : 'pr-6'} py-3 text-left text-sm font-semibold`}
                >
                  <div className="flex items-center gap-1.5">
                    {header}
                    {header !== 'SN' && (
                      <Image
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        alt="Sort"
                        width={12}
                        height={12}
                      />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id} className="border-b border-[#e4e7ec]">
                <td className="pl-6 pr-2.5 py-4 text-gray-900 text-sm">{doc.id}</td>
                <td className="pr-2.5 py-4 text-gray-900 text-sm">{doc.name}</td>
                <td className="pr-2.5 py-4 text-gray-900 text-sm">{doc.description}</td>
                <td className="pr-2.5 py-4 text-gray-900 text-sm">{doc.scope}</td>
                <td className="pr-6 py-4">
                  <div className="flex items-center gap-3">
                    <button className="text-[#0e9145] text-sm font-medium underline flex items-center gap-1.5">
                      <Image
                        src="/assets/icons/companies/edit-2.svg"
                        alt="Edit"
                        width={16}
                        height={16}
                      />
                      Edit
                    </button>
                    <button className="text-red-600 text-sm font-medium underline flex items-center gap-1.5">
                      <Image
                        src="/assets/icons/companies/trash.svg"
                        alt="Delete"
                        width={16}
                        height={16}
                      />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            <tr>
              <td colSpan={5}>
                <div className="h-28"></div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-3 pb-4 px-6 border-t border-[#e4e7ec] bg-white">
          <span className="text-sm text-gray-600">Page 1 of 10</span>
          <div className="flex gap-2">
            <button className="bg-white border border-[#cfd4dc] shadow-sm px-4 py-2 text-gray-700 text-sm rounded-lg">
              Previous
            </button>
            <button className="bg-white border border-[#cfd4dc] shadow-sm px-4 py-2 text-gray-700 text-sm rounded-lg">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentTypePage;