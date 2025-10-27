"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Calendar } from "lucide-react";
import { Modal } from "antd";
import Image from "next/image";

const bidApplicationsData = [
  {
    id: 1,
    sn: "1",
    applicationId: "BR/2/2024120610351",
    company: "Maxfront Tech",
    blockName: "PPL 300/301",
    dateCreated: "6/12/25 12:03PM",
    dateSubmitted: "4/12/25 12:09PM",
    status: "Submitted",
    payerEmail: "maxfront1@yvomail.com",
    invoiceReference: "BR/4HN/20250611095105",
    invoiceStatus: "Paid"
  },
  {
    id: 2,
    sn: "2",
    applicationId: "BR/2/2024120610351",
    company: "Maxfront Tech",
    blockName: "PPL 300/301",
    dateCreated: "6/12/25 12:03PM",
    dateSubmitted: "4/12/25 12:09PM",
    status: "Submitted",
    payerEmail: "maxfront1@yvomail.com",
    invoiceReference: "BR/4HN/20250611095105",
    invoiceStatus: "Paid"
  },
  {
    id: 3,
    sn: "3",
    applicationId: "BR/2/2024120610351",
    company: "Maxfront Tech",
    blockName: "PPL 300/301",
    dateCreated: "6/12/25 12:03PM",
    dateSubmitted: "4/12/25 12:09PM",
    status: "Submitted",
    payerEmail: "maxfront1@yvomail.com",
    invoiceReference: "BR/4HN/20250611095105",
    invoiceStatus: "Paid"
  },
  {
    id: 4,
    sn: "4",
    applicationId: "BR/2/2024120610351",
    company: "Maxfront Tech",
    blockName: "PPL 300/301",
    dateCreated: "6/12/25 12:03PM",
    dateSubmitted: "4/12/25 12:09PM",
    status: "Submitted",
    payerEmail: "maxfront1@yvomail.com",
    invoiceReference: "BR/4HN/20250611095105",
    invoiceStatus: "Paid"
  },
  {
    id: 5,
    sn: "5",
    applicationId: "BR/2/2024120610351",
    company: "Maxfront Tech",
    blockName: "PPL 300/301",
    dateCreated: "6/12/25 12:03PM",
    dateSubmitted: "4/12/25 12:09PM",
    status: "Submitted",
    payerEmail: "maxfront1@yvomail.com",
    invoiceReference: "BR/4HN/20250611095105",
    invoiceStatus: "Paid"
  },
  {
    id: 6,
    sn: "6",
    applicationId: "BR/2/2024120610351",
    company: "Maxfront Tech",
    blockName: "PPL 300/301",
    dateCreated: "6/12/25 12:03PM",
    dateSubmitted: "4/12/25 12:09PM",
    status: "Submitted",
    payerEmail: "maxfront1@yvomail.com",
    invoiceReference: "BR/4HN/20250611095105",
    invoiceStatus: "Paid"
  }
];

const tabOptions = [
  { value: "bid-applications", label: "All Bid Applications" },
  { value: "submitted", label: "Submitted" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "unapproved", label: "Unapproved" },
  { value: "cancelled", label: "Cancelled" },
];

const SubmittedApplications = () => {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("submitted");
  const [statusFilter, setStatusFilter] = useState("");
  const [blockFilter, setBlockFilter] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [comment, setComment] = useState("");
  const router = useRouter();

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
    setComment("");
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setComment("");
  };

  const toggleRowExpansion = (id: number) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const handleTabChange = (value: string) => {
    if (value !== activeTab) {
      setActiveTab(value);
      router.push(`/bid-applications/${value}`);
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "px-2 py-1 rounded-lg text-xs font-medium ";
    switch (status) {
      case "Approved":
        return `${baseClasses} bg-green-100 text-green-800`;
      case "Submitted":
        return `${baseClasses} bg-blue-200 text-blue-800`;
      case "Pending":
        return `${baseClasses} bg-orange-100 text-orange-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  return (
    <div className="flex flex-col w-full items-start gap-6 relative p-6">
      <Modal
        title="Add a Comment"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
        width={500}
      >
        <div className="py-4">
          <p className="text-sm text-gray-600 mb-4">
            Enter a comment, before approving this application.
          </p>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Comment<span className="text-red-600">*</span>
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0e9145] focus:border-transparent resize-none"
              placeholder="Enter a comment "
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={handleCancel}
              className="px-6 py-2 border border-gray-300 rounded-lg text-sm font-medium text-red-600 hover:bg-gray-50 transition-colors flex items-center gap-1.5"
            >
              <Image
                src="/assets/icons/companies/close-circle.svg"
                alt="Close"
                width={16}
                height={16}
              />
              Cancel
            </button>
            <button
              onClick={handleOk}
              className="px-6 py-2 bg-[#0e9145] hover:bg-[#0c7a38] text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5"
            >
              <Image
                src="/assets/icons/companies/tick-circle.svg"
                alt="Approve"
                width={16}
                height={16}
              />
              Approve
            </button>
          </div>
        </div>
      </Modal>

      <div className="flex flex-col w-full items-start gap-4 relative">
        <div className="flex items-center justify-between w-full">
          <h1 className="font-bold text-black text-4xl text-[32px] tracking-[0] leading-[43.2px] font-inter">
            Submitted Applications
          </h1>
        </div>

        <div className="flex items-start gap-4 w-full">
          <div className="relative flex-1">
            <div className="relative">
              <input
                placeholder="Search"
                className="w-full pl-3.5 pr-12 py-2.5 bg-white border border-[#cfd4dc] rounded-lg shadow-sm font-normal text-[#667084] text-base"
              />
              <div className="absolute right-3.5 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                <Search className="w-5 h-5 text-[#667084]" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 w-[328px]">
            <div className="flex-1">
              <div className="relative">
                <input
                  placeholder="From"
                  className="w-full pl-3.5 pr-12 py-2.5 bg-white border border-[#cfd4dc] rounded-lg shadow-sm font-normal text-gray-500 text-sm"
                />
                <Calendar className="absolute right-3.5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
              </div>
            </div>
            <div className="flex-1">
              <div className="relative">
                <input
                  placeholder="To"
                  className="w-full pl-3.5 pr-12 py-2.5 bg-white border border-[#cfd4dc] rounded-lg shadow-sm font-normal text-gray-500 text-sm"
                />
                <Calendar className="absolute right-3.5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
              </div>
            </div>
          </div>

          <select
            className="w-[269px] bg-white border border-[#cfd4dc] rounded-lg shadow-sm font-normal text-gray-500 text-sm px-3.5 py-2.5"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Filter by Status</option>
            <option value="submitted">Submitted</option>
          </select>

          <select
            className="w-[269px] bg-white border border-[#cfd4dc] rounded-lg shadow-sm font-normal text-gray-500 text-sm px-3.5 py-2.5"
            value={blockFilter}
            onChange={(e) => setBlockFilter(e.target.value)}
          >
            <option value="">Filter by Blocks</option>
            <option value="ppl300301">PPL 300/301</option>
          </select>

          <button className="h-auto px-6 py-1.5 border border-neutral-200 rounded-lg font-semibold text-[#8d8d8d] text-sm bg-white hover:bg-gray-50">
            Filter
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between w-full">
        <div className="flex bg-transparent p-0 gap-4">
          {tabOptions.map((tab) => (
            <button
              key={tab.value}
              onClick={() => handleTabChange(tab.value)}
              className={`min-w-[160px] flex justify-center px-4 py-3 rounded-[30px] border transition-colors ${
                activeTab === tab.value
                  ? "bg-[#0e9145] text-white border-[#0e9145] font-semibold"
                  : "bg-transparent text-neutral-600 border-neutral-200 font-normal hover:bg-gray-50"
              } text-sm`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start gap-[35px] w-full">
        <div className="w-full bg-white border border-[#e4e7ec] shadow-sm rounded-xl overflow-hidden">
          <div className="p-0">
            <table className="w-full">
              <thead>
                <tr className="bg-[#0e9145] border-b border-[#d2d6db]">
                  <th className="text-white font-semibold text-sm w-12 pl-4 pr-2.5 py-3 text-left">
                    SN
                  </th>
                  <th className="text-white font-semibold text-sm w-[180px] pl-4 pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Application ID
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                      </svg>
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-[130px] pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Company
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                      </svg>
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-[120px] pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Block Name
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                      </svg>
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-[140px] pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Date Created
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                      </svg>
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-[140px] pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Date Submitted
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                      </svg>
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-24 pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Status
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                      </svg>
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-[100px] pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Action
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                      </svg>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {bidApplicationsData.map((application) => (
                  <React.Fragment key={application.id}>
                    <tr className="border-b border-[#d2d6db]">
                      <td className="pl-4 pr-2.5 py-3">
                        <span className="font-normal text-[#090a0b] text-[15.5px]">
                          {application.sn}
                        </span>
                      </td>
                      <td className="pl-4 pr-2.5 py-3">
                        <span className="font-normal text-[#090a0b] text-[15.5px]">
                          {application.applicationId}
                        </span>
                      </td>
                      <td className="pr-2.5 py-3">
                        <button
                          onClick={() => router.push('/companies/company-info')}
                          className="font-normal text-blue-600 text-[15.5px] underline cursor-pointer hover:text-blue-800"
                        >
                          {application.company}
                        </button>
                      </td>
                      <td className="px-2.5 py-3">
                        <span className="font-normal text-[#090a0b] text-[15px]">
                          {application.blockName}
                        </span>
                      </td>
                      <td className="px-2.5 py-3">
                        <span className="font-normal text-[#090a0b] text-[15px]">
                          {application.dateCreated}
                        </span>
                      </td>
                      <td className="px-2.5 py-3">
                        <span className="font-normal text-[#090a0b] text-[15px]">
                          {application.dateSubmitted}
                        </span>
                      </td>
                      <td className="px-2.5 py-3">
                        <span className={getStatusBadge(application.status)}>
                          {application.status}
                        </span>
                      </td>
                      <td className="pr-2.5 py-3">
                        <button
                          onClick={() => toggleRowExpansion(application.id)}
                          className="flex items-center justify-center hover:bg-gray-50 p-1 rounded"
                        >
                          <svg className={`w-5 h-5 text-gray-600 transition-transform ${expandedRow === application.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                    {expandedRow === application.id && (
                      <tr className="border-b border-neutral-200 bg-white">
                        <td colSpan={8} className="px-[91px] py-[25px]">
                          <div className="flex flex-col gap-6 w-full">
                            <div className="flex items-center justify-between w-full">
                              <div className="font-normal text-neutral-600 text-base">
                                <span className="font-bold">
                                  Payer Email
                                  <br />
                                </span>
                                <br />
                                {application.payerEmail}
                              </div>
                              <div className="font-normal text-neutral-600 text-base">
                                <span className="font-bold">
                                  Invoice Reference
                                  <br />
                                </span>
                                <br />
                                {application.invoiceReference}
                              </div>
                              <div className="font-normal text-neutral-600 text-base">
                                <span className="font-bold">
                                  Invoice Status
                                  <br />
                                </span>
                                <br />
                                {application.invoiceStatus}
                              </div>
                              <button
                                onClick={() => toggleRowExpansion(application.id)}
                                className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                              >
                                <svg className="w-4 h-4 text-gray-600 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                              </button>
                            </div>
                            <div className="w-full h-px bg-gray-200"></div>
                            <div className="flex justify-between gap-[17px]">
                              <div className="flex gap-[17px]">
                                <button 
                                  onClick={showModal}
                                  className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  Approve
                                </button>
                                <button 
                                  onClick={showModal}
                                  className="flex items-center gap-1.5 bg-white hover:bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm font-medium border border-neutral-200"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                  Disapprove
                                </button>
                              </div>
                              <div className="flex gap-[17px]">
                                <button 
                                  onClick={() => router.push('/companies/company-info')}
                                  className="flex items-center gap-1.5 bg-[#0e9145] hover:bg-[#0e9145]/90 text-white px-4 py-2 rounded-lg text-sm font-medium"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                  </svg>
                                  View
                                </button>
                                <button className="flex items-center gap-1.5 border border-neutral-200 text-[#0e9145] px-4 py-2 rounded-lg text-sm font-medium bg-white hover:bg-gray-50">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                  </svg>
                                  Download
                                </button>
                                <button className="flex items-center gap-1.5 text-[#da1e28] px-4 py-2 text-sm font-medium underline hover:bg-red-50 rounded-lg">
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>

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
      </div>
    </div>
  );
};

export default SubmittedApplications;