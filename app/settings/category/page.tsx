"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const FAQCategoryPage = () => {
  const [categories] = useState([
    { 
      id: 1, 
      title: 'FAQ ON THE NIGERIA 2024 LICENSING ROUND',
      category: 'Category',
      date: 'July 14 2025'
    },
    { 
      id: 2, 
      title: 'FAQ ON THE NIGERIA 2024 LICENSING ROUND',
      category: 'Category',
      date: 'July 10 2025'
    },
    { 
      id: 3, 
      title: 'FAQ ON THE NIGERIA 2024 LICENSING ROUND',
      category: 'Category',
      date: 'July 24 2025'
    }
  ]);

  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const router = useRouter();

  const tabs = [
    { id: 'countries', label: 'Countries', active: false },
    { id: 'faq', label: 'FAQ', active: true },
    { id: 'schedules', label: 'Schedules', active: false },
    { id: 'announcements', label: 'Announcements', active: false },
    { id: 'onboard-users', label: 'Onboard Users', active: false },
    { id: 'users', label: 'Users', active: false },
    { id: 'doc-type', label: 'Doc Type', active: false },
    { id: 'roles', label: 'Roles', active: false },
    { id: 'blocks', label: 'Blocks', active: false }
  ];

  const handleDropdownToggle = (id: number) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  const handleAddCategory = () => {
    router.push('/settings/faq');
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
    router.push(routes[tabId] || '/settings/faq');
  };

  return (
    <div className="flex-1 bg-white">
      <div className="px-8 py-0">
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

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-4xl font-bold text-gray-900">Category</h2>
          <button onClick={handleAddCategory} className="bg-[#0e9145] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#0e9145]/90 transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Category
          </button>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div key={category.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow relative">
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2 leading-tight">
                  {category.title}
                </h3>
                <p className="text-xs text-gray-600 mb-4">{category.category}</p>
                <div className="flex items-center justify-between text-xs text-white bg-[#0e9145] rounded-lg px-3 py-2 mb-4">
                  <Image
                    src="/assets/icons/companies/clock.svg"
                    alt="Clock"
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                  {category.date}
                  <button
                    onClick={() => handleDropdownToggle(category.id)}
                    className="p-1 rounded-full hover:bg-[#0e9145]/80"
                  >
                    <Image
                      src="/assets/icons/companies/more-circle.svg"
                      alt="More"
                      width={16}
                      height={16}
                      className="w-4 h-4"
                    />
                  </button>
                  {openDropdown === category.id && (
                    <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full">
                        <Image
                          src="/assets/icons/companies/eye2.svg"
                          alt="Activate"
                          width={16}
                          height={16}
                        />
                        View
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full">
                        <Image
                          src="/assets/icons/companies/edit.svg"
                          alt="Edit"
                          width={16}
                          height={16}
                        />
                        Edit
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-50 w-full">
                        <Image
                          src="/assets/icons/companies/trash.svg"
                          alt="Delete"
                          width={16}
                          height={16}
                        />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQCategoryPage;