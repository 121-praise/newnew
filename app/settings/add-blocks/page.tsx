"use client";
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

const AddBlockPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    blockName: '',
    blockDescription: '',
    selectBlockTerrain: '',
    blockSize: '',
    blockIsCharterOffshoreOrLeft: ''
  });

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
  };

  const handleBack = () => {
    router.push('/settings/blocks');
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

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Block</h2>

      {/* Form */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        {/* First Row - Block Name, Block Description, Select Block Terrain */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Block Name<span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Block Name"
              value={formData.blockName}
              onChange={(e) => handleChange('blockName', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Block Description<span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Description"
              value={formData.blockDescription}
              onChange={(e) => handleChange('blockDescription', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Block Terrain<span className="text-red-600">*</span>
            </label>
            <select
              value={formData.selectBlockTerrain}
              onChange={(e) => handleChange('selectBlockTerrain', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent bg-white"
            >
              <option value="">Select Block Terrain</option>
              <option value="onshore">Onshore</option>
              <option value="offshore">Offshore</option>
              <option value="deepwater">Deepwater</option>
            </select>
          </div>
        </div>

        {/* Second Row - Block Size, Block is a Charter Offshore or Left */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Block Size<span className="text-red-600">*</span>
            </label>
            <select
              value={formData.blockSize}
              onChange={(e) => handleChange('blockSize', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent bg-white"
            >
              <option value="">Select Block Size</option>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Block is a Charter (Offshore or Left)<span className="text-red-600">*</span>
            </label>
            <select
              value={formData.blockIsCharterOffshoreOrLeft}
              onChange={(e) => handleChange('blockIsCharterOffshoreOrLeft', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent bg-white"
            >
              <option value="">Yes</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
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

export default AddBlockPage;