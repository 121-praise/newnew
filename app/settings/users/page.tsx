"use client";
import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from "next/image";

const UsersManagementPage = () => {
  const [users] = useState([
    { id: 1, name: 'Thomas Oyato', email: 'thomasosa@gmail.com', phone: '09070323242' },
    { id: 2, name: 'Thomas Oyato', email: 'thomasosa@gmail.com', phone: '09070323242' },
    { id: 3, name: 'Thomas Oyato', email: 'thomasosa@gmail.com', phone: '09070323242' },
    { id: 4, name: 'Thomas Oyato', email: 'thomasosa@gmail.com', phone: '09070323242' }
  ]);

  const tabs = [
    { id: 'countries', label: 'Countries', active: false },
    { id: 'faq', label: 'FAQ', active: false },
    { id: 'schedules', label: 'Schedules', active: false },
    { id: 'announcements', label: 'Announcements', active: false },
    { id: 'onboard-users', label: 'Onboard Users', active: false },
    { id: 'users', label: 'Users', active: true },
    { id: 'doc-type', label: 'Doc Type', active: false },
    { id: 'roles', label: 'Roles', active: false },
    { id: 'blocks', label: 'Blocks', active: false }
  ];

  const router = useRouter();

  const handleAddUser = () => {
    router.push('/settings/add-staff');
  };

  const handleManageRoles = () => {
    router.push('/settings/manage-role');
  };

  const handleUpdateStaff = () => {
    router.push('/settings/manage-user-role');
  };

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
    router.push(routes[tabId] || '/settings/users');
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

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-4xl font-bold text-gray-900">Users</h2>
        <button onClick={handleAddUser} className="bg-[#0e9145] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0c7d3a] transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add User
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0e9145] text-white">
              <th className="px-6 py-3.5 text-left text-sm font-semibold w-16">SN</th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Name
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
                  Phone Number
                  <Image src="/assets/icons/companies/chevrons-up-down.svg" alt="Sort" className="w-3 h-3" width={12} height={12} />
                </div>
              </th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Action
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
                <td className="px-6 py-4 text-sm text-gray-900">{user.email}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{user.phone}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <button onClick={handleManageRoles} className="text-[#0e9145] text-sm font-medium underline flex items-center gap-1.5">
                      <Image src="/assets/icons/companies/edit-2.svg" alt="Manage Roles" className="w-4 h-4" width={16} height={16} />
                      Manage Roles
                    </button>
                    <button onClick={handleUpdateStaff} className="text-[#0e9145] text-sm font-medium underline flex items-center gap-1.5">
                      <Image src="/assets/icons/companies/green-edit.svg" alt="Update Staff" className="w-4 h-4" width={16} height={16} />
                      Update Staff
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

export default UsersManagementPage;