"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Calendar, Download } from "lucide-react";
import Image from "next/image";

const paidInvoicesData = [
  {
    id: 1,
    sn: "1",
    paymentReference: "Payment for PPL271",
    company: "Maxfront Technologies",
    type: "Application",
    amount: "23,000",
    created: "4/12/25 12:09PM",
    approvalDate: "4/12/25 12:09PM",
    status: "Paid"
  },
  {
    id: 2,
    sn: "2",
    paymentReference: "Payment for PPL271",
    company: "Maxfront Technologies",
    type: "Registration",
    amount: "23,000",
    created: "4/12/25 12:09PM",
    approvalDate: "4/12/25 12:09PM",
    status: "Paid"
  },
  {
    id: 3,
    sn: "3",
    paymentReference: "Payment for PPL271",
    company: "Maxfront Technologies",
    type: "Registration",
    amount: "23,000",
    created: "4/12/25 12:09PM",
    approvalDate: "4/12/25 12:09PM",
    status: "Paid"
  },
  {
    id: 4,
    sn: "4",
    paymentReference: "Payment for PPL271",
    company: "Maxfront Technologies",
    type: "Registration",
    amount: "23,000",
    created: "4/12/25 12:09PM",
    approvalDate: "4/12/25 12:09PM",
    status: "Paid"
  },
  {
    id: 5,
    sn: "5",
    paymentReference: "Payment for PPL271",
    company: "Maxfront Technologies",
    type: "Application",
    amount: "23,000",
    created: "4/12/25 12:09PM",
    approvalDate: "4/12/25 12:09PM",
    status: "Paid"
  },
  {
    id: 6,
    sn: "6",
    paymentReference: "Payment for PPL271",
    company: "Maxfront Technologies",
    type: "Application",
    amount: "23,000",
    created: "4/12/25 12:09PM",
    approvalDate: "4/12/25 12:09PM",
    status: "Paid"
  },
  {
    id: 7,
    sn: "7",
    paymentReference: "Payment for PPL271",
    company: "Maxfront Technologies",
    type: "Application",
    amount: "23,000",
    created: "4/12/25 12:09PM",
    approvalDate: "4/12/25 12:09PM",
    status: "Paid"
  },
  {
    id: 8,
    sn: "8",
    paymentReference: "Payment for PPL271",
    company: "Maxfront Technologies",
    type: "Application",
    amount: "23,000",
    created: "4/12/25 12:09PM",
    approvalDate: "4/12/25 12:09PM",
    status: "Paid"
  },
  {
    id: 9,
    sn: "9",
    paymentReference: "Payment for PPL271",
    company: "Maxfront Technologies",
    type: "Application",
    amount: "23,000",
    created: "4/12/25 12:09PM",
    approvalDate: "4/12/25 12:09PM",
    status: "Paid"
  },
  {
    id: 10,
    sn: "10",
    paymentReference: "Payment for PPL271",
    company: "Maxfront Technologies",
    type: "Application",
    amount: "23,000",
    created: "4/12/25 12:09PM",
    approvalDate: "4/12/25 12:09PM",
    status: "Paid"
  }
];

const tabOptions = [
  { value: "all-invoices", label: "All Invoices" },
  { value: "pending-invoices", label: "Pending Invoices" },
  { value: "paid-invoices", label: "Paid Invoices" },
  { value: "unpaid-invoices", label: "Unpaid Invoices" },
  { value: "data-purchase-invoices", label: "Data Purchase Invoices" },
];

const PaidInvoices = () => {
  const [activeTab, setActiveTab] = useState("paid-invoices");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateRangeFilter, setDateRangeFilter] = useState({ from: "", to: "" });
  const router = useRouter();

interface TabOption {
    value: string;
    label: string;
}

interface Invoice {
    id: number;
    sn: string;
    paymentReference: string;
    company: string;
    type: string;
    amount: string;
    created: string;
    approvalDate: string;
    status: string;
}

interface DateRangeFilter {
    from: string;
    to: string;
}

const handleTabChange = (value: string) => {
    if (value !== activeTab) {
        setActiveTab(value);
        const routes: Record<string, string> = {
            "all-invoices": "/invoices/all-invoices",
            "pending-invoices": "/invoices/pending-invoices",
            "paid-invoices": "/invoices/paid-invoices",
            "unpaid-invoices": "/invoices/unpaid-invoices",
            "data-purchase-invoices": "/invoices/data-purchase-invoices"
        };
        router.push(routes[value]);
    }
};

interface StatusBadgeProps {
    status: string;
}

const getStatusBadge = (status: StatusBadgeProps["status"]): string => {
    const baseClasses = "px-2 py-1 rounded-lg text-xs font-medium";
    switch (status) {
        case "Paid":
            return `${baseClasses} bg-green-100 text-green-800`;
        case "Unpaid":
            return `${baseClasses} bg-red-100 text-red-800`;
        case "Pending":
            return `${baseClasses} bg-orange-100 text-orange-800`;
        default:
            return `${baseClasses} bg-gray-100 text-gray-800`;
    }
};

  return (
    <div className="flex flex-col w-full items-start gap-6 relative p-6">
      <div className="flex flex-col w-full items-start gap-4 relative">
        <div className="flex items-center justify-between w-full">
          <h1 className="font-bold text-black text-4xl text-[32px] tracking-[0] leading-[43.2px] font-inter">
            Paid Invoices
          </h1>
          <button className="flex items-center gap-2 bg-[#0e9145] hover:bg-[#0e9145]/90 text-white px-4 py-2 rounded-lg text-sm font-medium">
            <Download className="w-4 h-4" />
            Export
          </button>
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
                  value={dateRangeFilter.from}
                  onChange={(e) => setDateRangeFilter({ ...dateRangeFilter, from: e.target.value })}
                  className="w-full pl-3.5 pr-12 py-2.5 bg-white border border-[#cfd4dc] rounded-lg shadow-sm font-normal text-gray-500 text-sm"
                />
                <Calendar className="absolute right-3.5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
              </div>
            </div>
            <div className="flex-1">
              <div className="relative">
                <input
                  placeholder="To"
                  value={dateRangeFilter.to}
                  onChange={(e) => setDateRangeFilter({ ...dateRangeFilter, to: e.target.value })}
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
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
            <option value="pending">Pending</option>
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
                      Payment Reference
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-[130px] pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Company
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-[120px] pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Type
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-[140px] pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Amount
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-[140px] pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Created
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-[140px] pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Approval Date
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </th>
                  <th className="text-white font-semibold text-sm w-24 pr-2.5 py-3 text-left">
                    <div className="flex items-center gap-1.5">
                      Status
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {paidInvoicesData.map((invoice, index) => (
                  <tr key={invoice.id} className="border-b border-[#d2d6db]">
                    <td className="pl-4 pr-2.5 py-3">
                      <span className="font-normal text-[#090a0b] text-[15.5px]">
                        {invoice.sn}
                      </span>
                    </td>
                    <td className="pl-4 pr-2.5 py-3">
                      <span className="font-normal text-[#090a0b] text-[15.5px]">
                        {invoice.paymentReference}
                      </span>
                    </td>
                    <td className="pr-2.5 py-3">
                      <a
                        href="/companies/company-info"
                        className="font-normal text-blue-600 text-[15.5px] underline cursor-pointer"
                      >
                        {invoice.company}
                      </a>
                    </td>
                    <td className="px-2.5 py-3">
                      <span className="font-normal text-[#090a0b] text-[15px]">
                        {invoice.type}
                      </span>
                    </td>
                    <td className="px-2.5 py-3">
                      <span className="font-normal text-[#090a0b] text-[15px]">
                        {invoice.amount}
                      </span>
                    </td>
                    <td className="px-2.5 py-3">
                      <span className="font-normal text-[#090a0b] text-[15px]">
                        {invoice.created}
                      </span>
                    </td>
                    <td className="px-2.5 py-3">
                      <span className="font-normal text-[#090a0b] text-[15px]">
                        {invoice.approvalDate}
                      </span>
                    </td>
                    <td className="px-2.5 py-3">
                      <span className={getStatusBadge(invoice.status)}>
                        {invoice.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {/* Empty row for spacing equivalent to 3 rows after the 3rd row */}
                {paidInvoicesData.length > 3 && (
                  <tr style={{ height: "144px" }} className="">
                    <td colSpan={8}></td>
                  </tr>
                )}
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

export default PaidInvoices;