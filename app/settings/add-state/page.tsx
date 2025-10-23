"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, Trash2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface AddStatePageProps {
  stateHeaderIcon?: React.ReactNode; // Prop for custom icon in States header
  actionHeaderIcon?: React.ReactNode; // Prop for custom icon in Action header
}

const AddStatePage: React.FC<AddStatePageProps> = ({ stateHeaderIcon, actionHeaderIcon }) => {
  const [states] = useState([
    { id: 1, name: 'Atlanta' },
    { id: 2, name: 'Atlanta' },
    { id: 3, name: 'Atlanta' }
  ]);

  return (
    <div className="flex-1 px-8 py-6 bg-white">
      {/* Back Button */}
      <Link
        href="/settings"
        className="flex items-center gap-2 text-gray-600 mb-6 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back</span>
      </Link>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Add State to United States of America</h2>

      {/* Add State Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6 shadow-sm">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Enter State
        </label>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter state name"
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent"
          />
          <button className="bg-[#0e9145] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0e9145]/90 transition-colors">
            Add State
          </button>
        </div>
      </div>

      {/* States Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0e9145] border-b border-gray-200">
              <th className="px-6 py-3.5 text-left text-sm font-semibold w-20">SN</th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  States
                  {stateHeaderIcon || (
                    <Image
                      src="/assets/icons/companies/chevron-right.svg"
                      alt="Sort"
                      width={13.3}
                      height={13.3}
                      className="w-[13.3px] h-[13.3px]"
                    />
                  )}
                </div>
              </th>
              <th className="px-6 py-3.5 text-right text-sm font-semibold w-64">
                <div className="flex items-center justify-end gap-2">
                  Action
                  {actionHeaderIcon || (
                    <Image
                      src="/assets/icons/companies/chevron-right.svg"
                      alt="Sort"
                      width={13.3}
                      height={13.3}
                      className="w-[13.3px] h-[13.3px]"
                    />
                  )}
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {states.map((state, index) => (
              <tr key={state.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{index + 1}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{state.name}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-4">
                    <Link
                      href="/settings/add-city"
                      className="text-[#0e9145] text-sm font-medium hover:text-[#0e9145]/90 flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span className="underline">Add City</span>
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

export default AddStatePage;