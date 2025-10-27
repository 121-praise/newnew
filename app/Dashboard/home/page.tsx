"use client";

import React from "react";
import { Calendar, ChevronDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import Image from "next/image";

function DashboardHome() {
  const statsData = [
    {
      iconPath: "/assets/icons/companies/total-total-companies.svg",
      label: "Total Companies",
      value: "14",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-500"
    },
    {
      iconPath: "/assets/icons/companies/total-prequalified-companies.svg",
      label: "Prequalified Companies",
      value: "17",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-500"
    },
    {
      iconPath: "/assets/icons/dashboard/number-of-transactions-icon.svg",
      label: "Total Invoices",
      value: "950",
      bgColor: "bg-red-50",
      iconColor: "text-red-500"
    },
    {
      iconPath: "/assets/icons/dashboard/total-paid-invoice-icon.svg",
      label: "Paid Invoices",
      value: "900",
      bgColor: "bg-teal-50",
      iconColor: "text-teal-500"
    },
    {
      iconPath: "/assets/icons/companies/total-unpaid-icon.svg",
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

  return (
    <div className="min-h-screen ">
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

          {/* Recharts Bar Chart */}
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                barGap={8}
                barCategoryGap="20%"
              >
                <CartesianGrid strokeDasharray="0" stroke="#E5E7EB" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                />
                <YAxis 
                  domain={[0, 1000]}
                  ticks={[0, 250, 500, 750, 1000]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  tickFormatter={(value) => value === 1000 ? '1k' : value}
                />
                <Bar 
                  dataKey="totalInvoices" 
                  fill="#FB923C" 
                  radius={[8, 8, 0, 0]}
                  maxBarSize={40}
                />
                <Bar 
                  dataKey="paidInvoices" 
                  fill="#2DD4BF" 
                  radius={[8, 8, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;