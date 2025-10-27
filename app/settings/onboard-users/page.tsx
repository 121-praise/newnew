"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from "next/image";

const PrequalifiedUsersPage = () => {
  const [users] = useState([
    { id: 1, name: 'Maxfront Tech', type: 'Single', rcNumber: '12345678', email: 'maxfront@gmail.com', status: 'PreQualification' },
    { id: 2, name: 'Maxfront Tech', type: 'Single', rcNumber: '12345678', email: 'maxfront@gmail.com', status: 'PreQualification' },
    { id: 3, name: 'Maxfront Tech', type: 'Single', rcNumber: '12345678', email: 'maxfront@gmail.com', status: 'PreQualification' },
    { id: 4, name: 'Maxfront Tech', type: 'Single', rcNumber: '12345678', email: 'maxfront@gmail.com', status: 'PreQualification' },
    { id: 5, name: 'Maxfront Tech', type: 'Single', rcNumber: '12345678', email: 'maxfront@gmail.com', status: 'PreQualification' },
    { id: 6, name: 'Maxfront Tech', type: 'Single', rcNumber: '12345678', email: 'maxfront@gmail.com', status: 'PreQualification' },
    { id: 7, name: 'Maxfront Tech', type: 'Single', rcNumber: '12345678', email: 'maxfront@gmail.com', status: 'PreQualification' },
    { id: 8, name: 'Maxfront Tech', type: 'Single', rcNumber: '12345678', email: 'maxfront@gmail.com', status: 'PreQualification' },
    { id: 9, name: 'Maxfront Tech', type: 'Single', rcNumber: '12345678', email: 'maxfront@gmail.com', status: 'PreQualification' },
    { id: 10, name: 'Maxfront Tech', type: 'Single', rcNumber: '12345678', email: 'maxfront@gmail.com', status: 'PreQualification' }
  ]);

  const tabs = [
    { id: 'countries', label: 'Countries', active: false },
    { id: 'faq', label: 'FAQ', active: false },
    { id: 'schedules', label: 'Schedules', active: false },
    { id: 'announcements', label: 'Announcements', active: false },
    { id: 'onboard-users', label: 'Onboard Users', active: true },
    { id: 'users', label: 'Users', active: false },
    { id: 'doc-type', label: 'Doc Type', active: false },
    { id: 'roles', label: 'Roles', active: false },
    { id: 'blocks', label: 'Blocks', active: false }
  ];

  const router = useRouter();

  const handleTabClick = (tabId: string) => {
        const routes: { [key: string]: string } = {
      'countries': '/settings',
      'category': '/settings/category',
      'schedules': '/settings/schedules',
      'announcements': '/settings/announcements',
      'onboard-users': '/settings/onboard-users',
      'users': '/settings/users',
      'doc-type': '/settings/doc-type',
      'roles': '/settings/roles',
      'blocks': '/settings/blocks'
    };
    router.push(routes[tabId] || '/settings/onboard-users');
  };

  return (
    <div className="w-full px-8 py-6 bg-white">
      {/* Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`px-6 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              tab.active 
                ? 'bg-[#0e9145] text-white' 
                : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <h2 className="text-4xl font-bold text-gray-900 mb-6">2022 Prequalified Company Users</h2>

      {/* Users Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0e9145] text-white">
              <th className="px-6 py-3.5 text-left text-sm font-semibold w-16">SN</th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Names
                  <Image src="/assets/icons/companies/chevrons-up-down.svg" alt="Sort" className="w-3 h-3" width={12} height={12} />
                </div>
              </th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Type
                  <Image src="/assets/icons/companies/chevrons-up-down.svg" alt="Sort" className="w-3 h-3" width={12} height={12} />
                </div>
              </th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  RC Number
                  <Image src="/assets/icons/companies/chevrons-up-down.svg" alt="Sort" className="w-3 h-3" width={12} height={12} />
                </div>
              </th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Email
                  <Image src="/assets/icons/companies/chevrons-up-down.svg" alt="Sort" className="w-3 h-3" width={12} height={12} />
                </div>
              </th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Status
                  <Image src="/assets/icons/companies/chevrons-up-down.svg" alt="Sort" className="w-3 h-3" width={12} height={12} />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {users.map((user, index) => (
              <tr key={user.id} className="border-b border-gray-200">
                <td className="px-6 py-4 text-sm text-gray-900">{index + 1}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{user.name}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{user.type}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{user.rcNumber}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{user.email}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{user.status}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="px-6 py-4 flex items-center justify-between border-t border-gray-200 bg-white">
          <span className="text-sm text-gray-600">Page 1 of 10</span>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrequalifiedUsersPage;