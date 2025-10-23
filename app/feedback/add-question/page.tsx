"use client";
import React, { useState } from 'react';
import { ArrowLeft, Bold, Italic, Underline, Link2, List, AlignLeft, AlignCenter, AlignRight, ListOrdered } from 'lucide-react';
import Link from 'next/link';

const AddNewQuestionForm = () => {
  const [question, setQuestion] = useState('');
  const [order, setOrder] = useState('');
  const [steps, setSteps] = useState('');
  const [required, setRequired] = useState('');

  return (
    <div className="flex-1 px-8 py-4 bg-white">
      {/* Back Button */}
      <Link
        href="/feedback"
        className="flex items-center gap-2 text-gray-600 mb-6 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Question</h2>

      {/* Form */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        {/* Question Field */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Question<span className="text-red-600">*</span>
          </label>
          
          {/* Text Editor Toolbar */}
          <div className="border border-gray-300 rounded-t-lg bg-gray-50 px-3 py-2 flex items-center gap-2">
            <select className="text-xs border border-gray-300 rounded px-2 py-1 bg-white">
              <option>Paragraph</option>
              <option>Heading 1</option>
              <option>Heading 2</option>
            </select>
            
            <div className="w-px h-5 bg-gray-300"></div>
            
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Bold">
              <Bold className="w-4 h-4 text-gray-700" />
            </button>
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Italic">
              <Italic className="w-4 h-4 text-gray-700" />
            </button>
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Underline">
              <Underline className="w-4 h-4 text-gray-700" />
            </button>
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Link">
              <Link2 className="w-4 h-4 text-gray-700" />
            </button>
            
            <div className="w-px h-5 bg-gray-300"></div>
            
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Bullet List">
              <List className="w-4 h-4 text-gray-700" />
            </button>
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Numbered List">
              <ListOrdered className="w-4 h-4 text-gray-700" />
            </button>
            
            <div className="w-px h-5 bg-gray-300"></div>
            
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Align Left">
              <AlignLeft className="w-4 h-4 text-gray-700" />
            </button>
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Align Center">
              <AlignCenter className="w-4 h-4 text-gray-700" />
            </button>
            <button className="p-1.5 hover:bg-gray-200 rounded transition-colors" title="Align Right">
              <AlignRight className="w-4 h-4 text-gray-700" />
            </button>
          </div>
          
          {/* Text Area */}
          <textarea
            placeholder="Input your question?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 border border-t-0 border-gray-300 rounded-b-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
          />
        </div>

        {/* Three Dropdowns */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Order */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Order<span className="text-red-600">*</span>
            </label>
            <select
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Choose Block's Portal</option>
              <option value="1">Block 1</option>
              <option value="2">Block 2</option>
              <option value="3">Block 3</option>
            </select>
          </div>

          {/* Steps */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Steps<span className="text-red-600">*</span>
            </label>
            <select
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Select block title</option>
              <option value="step1">Step 1</option>
              <option value="step2">Step 2</option>
              <option value="step3">Step 3</option>
            </select>
          </div>

          {/* Required */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Required<span className="text-red-600">*</span>
            </label>
            <select
              value={required}
              onChange={(e) => setRequired(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">No</option>
              <option value="yes">Yes</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button className="bg-[#0e9145] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0e9145]/90 transition-colors">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddNewQuestionForm;