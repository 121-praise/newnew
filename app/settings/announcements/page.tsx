"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

const AnnouncementPage = () => {
  const [announcements] = useState([
    { id: 1, title: 'All', companies: 'All registered companies' },
    { id: 2, title: 'QUALIFICATION APPROVAL', companies: '' },
    { id: 3, title: 'BID LAUNCH NEWS', companies: '' },
    { id: 4, title: 'CERTIFIED LICENCES', companies: '' }
  ]);

  const tabs = [
    { id: 'countries', label: 'Countries', active: false },
    { id: 'faq', label: 'FAQ', active: false },
    { id: 'schedules', label: 'Schedules', active: false },
    { id: 'announcements', label: 'Announcements', active: true },
    { id: 'onboard-users', label: 'Onboard Users', active: false },
    { id: 'users', label: 'Users', active: false },
    { id: 'doc-type', label: 'Doc Type', active: false },
    { id: 'roles', label: 'Roles', active: false },
    { id: 'blocks', label: 'Blocks', active: false }
  ];

  const router = useRouter();

  const handleTabClick = (tabId: string) => {
    const routes: { [key: string]: string } = {
      'countries': '/settings',
      'faq': '/settings/faq',
      'schedules': '/settings/schedules',
      'announcements': '/settings/announcements',
      'onboard-users': '/settings/onboard-users',
      'users': '/settings/users',
      'doc-type': '/settings/doc-type',
      'roles': '/settings/roles',
      'blocks': '/settings/blocks'
    };
    router.push(routes[tabId] || '/settings/announcements');
  };

  const handleAddAnnouncement = () => {
    router.push('/settings/add-announcement');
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
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-4xl font-bold text-gray-900">Announcement</h2>
        <button onClick={handleAddAnnouncement} className="bg-[#0e9145] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0c7d3a] transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Announcement
        </button>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column - Announcements List */}
        <div className="col-span-3 h-150">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-700">All</span>
                <button className="border-2 border-[#0e9145] text-[#0e9145] px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-[#0e9145] hover:text-white transition-colors flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
              <p className="text-xs text-gray-500">All registered companies</p>
            </div>

            <div className="space-y-3 p-4">
              <div className="flex items-center">
                <Image
                  src="/assets/icons/companies/Group 3.svg"
                  alt="Active"
                  width={12}
                  height={12}
                  className="w-3 h-3 mr-3"
                />
                <span className="font-medium text-gray-800 text-semibold font-[family-name:var(--font-inter)]">
                  All registered companies
                </span>
              </div>
              {announcements.slice(1).map((announcement) => (
                <div key={announcement.id}>
                  <hr className="border-t border-gray-300" />
                  <div className="flex items-center text-gray-600 mt-3">
                    <Image
                      src="/assets/icons/companies/Group 1.svg"
                      alt="Inactive"
                      width={12}
                      height={12}
                      className="w-3 h-3 mr-3"
                    />
                    <span className="text-semibold font-[family-name:var(--font-inter)]">
                      {announcement.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Announcement Details */}
        <div className="col-span-9">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              NIGERIA LAUNCHES 2024 LICENSING ROUND AT OTC 2024 - 8TH MAY 2024
            </h3>
            
            <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
              <p>
                The 2024 Licensing Round represents an opportunity for both domestic and international 
                stakeholders to engage in the exploration and development of Nigerias hydrocarbon 
                resources. Unlike the Awardship of NUPRC, this licensing round prioritises transparency 
                and competitiveness in the allocation of exploration blocks.
              </p>

              <p>
                Central to the success of the 2024 Licensing Round is the availability of high-quality 
                geological and geophysical data. The National Data Repository (NDR) of NUPRC, has 
                undertaken significant efforts to compile and organize a comprehensive repository of 
                seismic datasets. We have ensured to make available to prospective bidders access to the 
                latest and most accurate information for informed decision-making.
              </p>

              <p>
                In line with the objectives of the licensing round, a mix of deep offshore, shallow water and 
                onshore blocks will be made available to interested investors. The offering comprise a 
                diverse range of exploration prospects, catering to varying technical and operational 
                preferences.
              </p>

              <p>
                Emphasising a holistic approach to resource management, the 2024 Licensing Round 
                prioritises environmental, social, and governance (ESG) considerations. NUPRC is 
                committed to ensuring that exploration activities are conducted in a manner that minimises 
                carbon emissions and mitigates environmental impact. By incorporating ESG criteria into the 
                licensing process, stakeholders can contribute to sustainable development while harnessing 
                Nigerias energy potential.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementPage;