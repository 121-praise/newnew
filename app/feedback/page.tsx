"use client";
import React, { useState } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';

const FeedbackQuestionsPage = () => {
  const [questions] = useState([
    { 
      id: 1, 
      question: 'View Question', 
      stage: 'BID APPLICATION', 
      required: 'True'
    },
    { 
      id: 2, 
      question: 'View Question', 
      stage: 'BID APPLICATION', 
      required: 'True'
    },
    { 
      id: 3, 
      question: 'View Question', 
      stage: 'BID APPLICATION', 
      required: 'True'
    }
  ]);

  return (
    <div className="flex-1 px-8 py-6 bg-white">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-4xl font-bold text-gray-900">Feedback Questions</h2>
        <Link
          href="/feedback/add-question"
          className="bg-[#0e9145] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0e9145]/90 transition-colors flex items-center gap-2"
        >
          <span className="text-lg">+</span>
          Add Question
        </Link>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0e9145] text-white">
              <th className="px-6 py-3.5 text-left text-sm font-semibold w-20">SN</th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Question
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                </div>
              </th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Stage
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                </div>
              </th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Required
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                </div>
              </th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Action
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                  </svg>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {questions.map((question, index) => (
              <tr key={question.id} className="border-b border-gray-200 hover:bg-gray-50 last:border-b-0">
                <td className="px-6 py-4 text-sm text-gray-900">{index + 1}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="text-[#0e9145] underline cursor-pointer hover:text-[#0e9145]/90">
                    {question.question}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{question.stage}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{question.required}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1.5 text-[#0e9145] text-sm font-medium hover:text-[#0e9145]/90">
                      <Edit className="w-4 h-4" />
                      <span className="underline">Edit</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-red-600 text-sm font-medium hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                      <span className="underline">Delete</span>
                    </button>
                    <button className="text-[#0e9145] text-sm font-medium hover:text-[#0e9145]/90">
                      <span className="underline">+ Response</span>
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

export default FeedbackQuestionsPage;