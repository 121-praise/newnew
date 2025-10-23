"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, ChevronDown, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface FAQQuestionsPageProps {
  snHeaderIcon?: React.ReactNode;
  questionHeaderIcon?: React.ReactNode;
  actionHeaderIcon?: React.ReactNode;
}

const FAQQuestionsPage: React.FC<FAQQuestionsPageProps> = ({ snHeaderIcon, questionHeaderIcon, actionHeaderIcon }) => {
  const [questions] = useState([
    { id: 1, text: 'What are the broad objectives of the 2025 licensing round?' },
    { id: 2, text: 'What type of license will be awarded to the winners of this licensing round?' },
    { id: 3, text: 'What are the blocks on offer?' },
    { id: 4, text: 'What are the processes involved in this licensing round?' },
    { id: 5, text: 'What are the timeline (start to finish) of the licensing round process?' },
    { id: 6, text: 'Who is eligible to bid for a petroleum prospecting licence?' },
    { id: 7, text: 'Who is ineligible or disqualified from participating in the licensing round?' },
    { id: 8, text: 'What are the mandatory documents applicants must possess?' },
    { id: 9, text: 'What should an applicant consider before deciding to participate in this licensing round?' },
    { id: 10, text: 'How will technical competence be measured?' },
    { id: 11, text: 'What are the requirements in proving financial capability?' },
    { id: 12, text: 'What is the maximum number of blocks that an applicant can bid for?' },
    { id: 13, text: 'Can an applicant request for refund of his bid registration fee?' },
    { id: 14, text: 'Can an applicant request for an opportunity to upload additional information on the website after the portal is closed?' },
    { id: 15, text: 'Can the signature bonus be paid in mors' }
  ]);

  const router = useRouter();

  const handleBack = () => {
    router.push('/settings/category');
  };

  const handleAddFAQ = () => {
    router.push('/settings/add-faq');
  };

  return (
    <div className="flex-1 px-8 py-6 bg-white">
      {/* Back Button */}
      <button onClick={handleBack} className="flex items-center gap-2 text-gray-600 mb-6 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
        <button onClick={handleAddFAQ} className="bg-[#0e9145] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0e9145]/90 transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add FAQ
        </button>
      </div>

      {/* Questions Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0e9145] border-b border-gray-200">
              <th className="px-6 py-3.5 text-left text-sm font-semibold w-20">
                <div className="flex items-center gap-2">
                  SN
                  {snHeaderIcon || (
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
              <th className="px-6 py-3.5 text-left text-sm font-semibold">
                <div className="flex items-center gap-2">
                  Question
                  {questionHeaderIcon || (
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
              <th className="px-6 py-3.5 text-right text-sm font-semibold w-64">
                <div className="flex items-center justify-end gap-2">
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
          <tbody className="bg-white">
            {questions.map((question) => (
              <tr key={question.id} className="border-b border-gray-200">
                <td className="px-6 py-4 text-sm text-gray-900">{question.id}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{question.text}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-3">
                    <button className="text-gray-500 hover:text-gray-700 transition-colors">
                      <Image
                        src="/assets/icons/companies/edit-2.svg"
                        alt="Edit"
                        width={16}
                        height={16}
                        className="w-4 h-4"
                      />
                    </button>
                    <button className="text-red-500 hover:text-red-600 transition-colors">
                      <Image
                        src="/assets/icons/companies/trash.svg"
                        alt="Delete"
                        width={16}
                        height={16}
                        className="w-4 h-4"
                      />
                    </button>
                    <button className="text-gray-400 hover:text-gray-600 transition-colors">
                      <Image
                        src="/assets/icons/companies/circled-arrow.svg"
                        alt="Delete"
                        width={16}
                        height={16}
                        className="w-4 h-4"
                      />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FAQQuestionsPage;