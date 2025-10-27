"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const CountriesPage = () => {
  const router = useRouter();
  const [countries] = useState([
    { id: 1, name: 'United States Of America' },
    { id: 2, name: 'United States Of America' },
    { id: 3, name: 'United States Of America' }
  ]);

  const tabs = [
    { id: 'countries', label: 'Countries', active: true },
    { id: 'faq', label: 'FAQ', active: false },
    { id: 'schedules', label: 'Schedules', active: false },
    { id: 'announcements', label: 'Announcements', active: false },
    { id: 'onboard-users', label: 'Onboard Users', active: false },
    { id: 'users', label: 'Users', active: false },
    { id: 'doc-type', label: 'Doc Type', active: false },
    { id: 'roles', label: 'Roles', active: false },
    { id: 'blocks', label: 'Blocks', active: false }
  ];

  const handleTabClick = (tabId: string) => {
        const routes: { [key: string]: string } = {
      'countries': '/settings',
      'faq': '/settings/category',
      'schedules': '/settings/schedules',
      'announcements': '/settings/announcements',
      'onboard-users': '/settings/onboard-users',
      'users': '/settings/users',
      'doc-type': '/settings/doc-type',
      'roles': '/settings/roles',
      'blocks': '/settings/blocks'
    };
    router.push(routes[tabId] || '/settings');
  };

  return (
    <div className="flex-1 px-8 py-6 bg-white">
      {/* Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`px-6 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              tab.active 
                ? 'bg-[#0e9145] text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Countries, States and Cities</h2>

      {/* Add Country Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6 shadow-sm">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Enter Country
        </label>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter country name"
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent"
          />
          <button className="bg-[#0e9145] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0e9145]/90 transition-colors">
            Add Country
          </button>
        </div>
      </div>

      {/* Countries Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0e9145] border-b border-gray-200">
              <th className="px-6 py-3.5 text-left text-sm font-semibold w-20">SN</th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Country
                  <Image
                    src="/assets/icons/companies/chevrons-up-down.svg"
                    alt="Sort"
                    width={13.3}
                    height={13.3}
                    className="w-[13.3px] h-[13.3px]"
                  />
                </div>
              </th>
              <th className="px-6 py-3.5 text-right text-sm font-semibold w-64">
                <div className="flex items-center justify-end gap-2">
                  Action
                  <Image
                    src="/assets/icons/companies/chevrons-up-down.svg"
                    alt="Sort"
                    width={13.3}
                    height={13.3}
                    className="w-[13.3px] h-[13.3px]"
                  />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {countries.map((country, index) => (
              <tr key={country.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{index + 1}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{country.name}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-4">
                    <Link
                      href="/settings/add-state"
                      className="text-[#0e9145] text-sm font-medium hover:text-[#0e9145]/90 flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span className="underline">Add State</span>
                    </Link>
                    <button className="text-red-600 text-sm font-medium hover:text-red-700 flex items-center gap-1.5">
                      <Trash2 className="w-4 h-4" />
                      <span className="underline">Delete</span>
                    </button>
                  </div>
                </td>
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

export default CountriesPage;