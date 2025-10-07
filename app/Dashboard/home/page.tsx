"use client";
import { useState } from "react";
import Image from "next/image";
import { 
  Calendar,
  ChevronDown
} from "lucide-react";

function DashboardHome() {
  const statsData = [
    {
      iconPath: "/assets/icons/companies/total-total-companies.svg", // Add your icon path here
      label: "Total Companies",
      value: "14",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-500"
    },
    {
      iconPath: "/assets/icons/companies/total-prequalified-companies.svg", // Add your icon path here
      label: "Prequalified Companies",
      value: "17",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-500"
    },
    {
      iconPath: "/assets/icons/dashboard/number-of-transactions-icon.svg", // Add your icon path here
      label: "Total Invoices",
      value: "950",
      bgColor: "bg-red-50",
      iconColor: "text-red-500"
    },
    {
      iconPath: "/assets/icons/dashboard/total-paid-invoice-icon.svg", // Add your icon path here
      label: "Paid Invoices",
      value: "900",
      bgColor: "bg-teal-50",
      iconColor: "text-teal-500"
    },
    {
      iconPath: "/assets/icons/companies/total-unpaid-icon.svg", // Add your icon path here
      label: "Unpaid Invoices",
      value: "50",
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-600"
    }
  ];

  const chartData = [
    { month: "Jan", totalInvoices: 320, paidInvoices: 280 },
    { month: "Feb", totalInvoices: 380, paidInvoices: 350 },
    { month: "Mar", totalInvoices: 280, paidInvoices: 310 },
    { month: "Apr", totalInvoices: 450, paidInvoices: 390 },
    { month: "May", totalInvoices: 520, paidInvoices: 480 },
    { month: "Jun", totalInvoices: 680, paidInvoices: 590 }
  ];

  // Calculate max value for chart scaling
  const maxValue = Math.max(...chartData.flatMap(d => [d.totalInvoices, d.paidInvoices]));
  const chartHeight = 300;
  const yAxisMax = 1000;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="p-8">
        {/* Welcome Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back, Eneyeme</h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-5 gap-4 mb-4">
          {statsData.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <Image
                src={stat.iconPath}
                alt={stat.label}
                width={40}
                height={40}
                className="mb-3"
              />
              <div className="text-xs text-gray-500 mb-1">{stat.label}</div>
              <div className="text-3xl font-bold text-gray-800">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-800">Stats</h2>
            <div className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-gray-800">
              <Calendar className="w-4 h-4" />
              <span>Jan 1 - Jun 30</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-400"></div>
              <span className="text-sm text-gray-600">Total Invoices</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-teal-400"></div>
              <span className="text-sm text-gray-600">Paid Invoices</span>
            </div>
          </div>

          {/* Custom Bar Chart */}
          <div className="relative" style={{ height: `${chartHeight}px` }}>
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-8 w-12 flex flex-col justify-between text-xs text-gray-500">
              <span>1k</span>
              <span>750</span>
              <span>500</span>
              <span>250</span>
              <span>0</span>
            </div>

            {/* Chart area */}
            <div className="absolute left-14 right-0 top-0 bottom-8">
              {/* Grid lines */}
              <div className="relative h-full">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="absolute left-0 right-0 border-t border-gray-200"
                    style={{ top: `${i * 25}%` }}
                  ></div>
                ))}

                {/* Bars */}
                <div className="absolute inset-0 flex items-end justify-around px-4">
                  {chartData.map((data, index) => (
                    <div key={index} className="flex items-end gap-2 flex-1 justify-center">
                      {/* Total Invoices Bar */}
                      <div
                        className="bg-orange-400 rounded-t w-10 transition-all hover:opacity-80"
                        style={{
                          height: `${(data.totalInvoices / yAxisMax) * 100}%`,
                        }}
                        title={`Total: ${data.totalInvoices}`}
                      ></div>
                      {/* Paid Invoices Bar */}
                      <div
                        className="bg-teal-400 rounded-t w-10 transition-all hover:opacity-80"
                        style={{
                          height: `${(data.paidInvoices / yAxisMax) * 100}%`,
                        }}
                        title={`Paid: ${data.paidInvoices}`}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* X-axis labels */}
            <div className="absolute left-14 right-0 bottom-0 flex justify-around text-xs text-gray-600">
              {chartData.map((data, index) => (
                <span key={index} className="flex-1 text-center">{data.month}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;