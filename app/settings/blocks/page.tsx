"use client";
import React, { useState } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const BlocksPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Blocks');
  const [blocks, setBlocks] = useState([
    { id: 1, name: 'Block 988', description: 'Block 988', terrain: 'Onshore', risk: 10, openForBid: 'No', wellCount: 0 },
    { id: 2, name: 'Block 989', description: 'Block 989', terrain: 'Onshore', risk: 10, openForBid: 'No', wellCount: 0 },
    { id: 3, name: 'Block 988', description: 'Block 988', terrain: 'Onshore', risk: 10, openForBid: 'No', wellCount: 0 },
    { id: 4, name: 'Block 988', description: 'Block 988', terrain: 'Onshore', risk: 10, openForBid: 'No', wellCount: 0 },
    { id: 5, name: 'Block 989', description: 'Block 989', terrain: 'Onshore', risk: 10, openForBid: 'No', wellCount: 0 },
    { id: 6, name: 'Block 989', description: 'Block 989', terrain: 'Onshore', risk: 10, openForBid: 'No', wellCount: 0 },
    { id: 7, name: 'Block 988', description: 'Block 988', terrain: 'Onshore', risk: 10, openForBid: 'No', wellCount: 0 },
    { id: 8, name: 'Block 988', description: 'Block 988', terrain: 'Onshore', risk: 10, openForBid: 'No', wellCount: 0 },
    { id: 9, name: 'Block 989', description: 'Block 989', terrain: 'Onshore', risk: 10, openForBid: 'No', wellCount: 0 },
    { id: 10, name: 'Block 988', description: 'Block 988', terrain: 'Onshore', risk: 10, openForBid: 'No', wellCount: 0 }
  ]);

  const tabs = [
    { id: 'countries', label: 'countries', active: false },
    { id: 'faq', label: 'FAQ', active: false },
    { id: 'schedules', label: 'Schedules', active: false },
    { id: 'announcement', label: 'Announcement', active: false },
    { id: 'onboard-users', label: 'Onboard Users', active: false },
    { id: 'users', label: 'Users', active: false },
    { id: 'doc-type', label: 'Doc Type', active: false },
    { id: 'blocks', label: 'Blocks', active: true }
  ];

  const handleTabClick = (tabId: string) => {
    const routes: { [key: string]: string } = {
      'countries': '/settings',
      'category': '/settings/category',
      'schedules': '/settings/schedules',
      'announcement': '/settings/announcement',
      'onboard-users': '/settings/onboard-users',
      'users': '/settings/users',
      'doc-type': '/settings/doc-type',
      'blocks': '/settings/blocks'
    };
    setActiveTab(tabId);
    router.push(routes[tabId] || '/settings/blocks');
  };

  const handleAddBlock = () => {
    router.push('/settings/add-blocks');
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

      <h2 className="text-4xl font-bold text-gray-900 mb-6">Blocks</h2>

      {/* Add Block Button */}
      <div className="flex justify-end mb-4">
        <button onClick={handleAddBlock} className="bg-[#0e9145] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0e9145]/90 transition-colors">
          + Add Block
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0e9145] text-white">
              <th className="px-4 py-3.5 text-left text-sm font-semibold">ID</th>
              <th className="px-4 py-3.5 text-left text-sm font-semibold">Name</th>
              <th className="px-4 py-3.5 text-left text-sm font-semibold">Description</th>
              <th className="px-4 py-3.5 text-left text-sm font-semibold">Terrain</th>
              <th className="px-4 py-3.5 text-left text-sm font-semibold">Risk</th>
              <th className="px-4 py-3.5 text-left text-sm font-semibold">Open For Bid</th>
              <th className="px-4 py-3.5 text-left text-sm font-semibold">Well Count</th>
              <th className="px-4 py-3.5 text-left text-sm font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {blocks.map((block, index) => (
              <tr key={block.id} className="border-b border-gray-200 hover:bg-gray-50 last:border-b-0">
                <td className="px-4 py-4 text-sm text-gray-900">{index + 1}</td>
                <td className="px-4 py-4 text-sm text-gray-900">{block.name}</td>
                <td className="px-4 py-4 text-sm text-gray-900">{block.description}</td>
                <td className="px-4 py-4 text-sm text-gray-900">{block.terrain}</td>
                <td className="px-4 py-4 text-sm text-gray-900">{block.risk}</td>
                <td className="px-4 py-4 text-sm text-gray-900">{block.openForBid}</td>
                <td className="px-4 py-4 text-sm text-gray-900">{block.wellCount}</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1.5 text-[#0e9145] text-sm font-medium hover:text-[#0e9145]/90">
                      <Edit className="w-4 h-4" />
                      <span className="underline">Edit</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-red-600 text-sm font-medium hover:text-red-700">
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

export default BlocksPage;