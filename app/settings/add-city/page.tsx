"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { Trash2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface AddCityPageProps {
  cityHeaderIcon?: React.ReactNode; // Prop for custom icon in City header
  actionHeaderIcon?: React.ReactNode; // Prop for custom icon in Action header
}

const AddCityPage: React.FC<AddCityPageProps> = ({ cityHeaderIcon, actionHeaderIcon }) => {
  const [cities] = useState([
    { id: 1, name: 'George' },
    { id: 2, name: 'George' },
    { id: 3, name: 'George' }
  ]);

  return (
    <div className="flex-1 px-8 py-4 bg-white">
      {/* Back Button */}
      <Link
        href="/settings/add-state"
        className="flex items-center gap-2 text-gray-600 mb-6 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Add City to Atlanta</h2>

      {/* Add City Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6 shadow-sm">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Enter City
        </label>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter city name"
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <button className="bg-[#0e9145] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors">
            Add City
          </button>
        </div>
      </div>

      {/* Cities Table */}
      <div className="w-full bg-white border border-[#e4e7ec] shadow-sm rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0e9145] border-b border-[#d2d6db]">
              <th className="text-white font-semibold text-sm w-12 pl-4 pr-2.5 py-3 text-left">SN</th>
              <th className="text-white font-semibold text-sm pl-4 pr-2.5 py-3 text-left">
                <div className="flex items-center gap-1.5">
                  City
                  {cityHeaderIcon || (
                    <Image
                      src="/assets/icons/companies/chevrons-up-down.svg"
                      alt="Sort"
                      width={13.3}
                      height={13.3}
                      className="w-[13.3px] h-[13.3px]"
                    />
                  )}
                </div>
              </th>
              <th className="text-white font-semibold text-sm w-20 pl-6 pr-2.5 py-3 text-left">
                <div className="flex items-center gap-1.5">
                  Action
                  {actionHeaderIcon || (
                    <Image
                      src="/assets/icons/companies/chevrons-up-down.svg"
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
          <tbody>
            {cities.map((city, index) => (
              <tr key={city.id} className="border-b border-[#d2d6db]">
                <td className="pl-4 pr-2.5 py-3">
                  <span className="font-normal text-[#090a0b] text-[15.5px]">{index + 1}</span>
                </td>
                <td className="pl-4 pr-2.5 py-3">
                  <span className="font-normal text-[#090a0b] text-[15.5px]">{city.name}</span>
                </td>
                <td className="pl-6 pr-4 py-3">
                  <button className="text-red-600 text-sm font-medium hover:text-red-700 flex items-center gap-1.5">
                    <Trash2 className="w-4 h-4" />
                    <span className="underline">Delete</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-3 pb-4 px-6 border-t border-[#e4e7ec]">
          <span className="text-sm text-gray-600">Page 1 of 10</span>
          <div className="flex space-x-2">
            <button className="bg-white border border-[#cfd4dc] shadow-sm px-3.5 py-2 text-gray-700 text-sm rounded-lg hover:bg-gray-50">
              Previous
            </button>
            <button className="bg-white border border-[#cfd4dc] shadow-sm px-3.5 py-2 text-gray-700 text-sm rounded-lg hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCityPage;