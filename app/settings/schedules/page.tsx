"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const ScheduleEventsPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("schedules");
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  const events = [
    {
      id: 1,
      eventType: "Announcement",
      description: "Announcement of Licensing Round",
      startDate: "29/04/2024",
      endDate: "29/04/2024",
      status: "Inactive",
    },
    {
      id: 2,
      eventType: "Launch",
      description: "Launch of Licensing Round",
      startDate: "29/04/2024",
      endDate: "29/04/2024",
      status: "Inactive",
    },
    {
      id: 3,
      eventType: "Prebid Event",
      description: "Prebid Conference",
      startDate: "29/04/2024",
      endDate: "29/04/2024",
      status: "Inactive",
    },
  ];

  const tabs = [
    { id: "countries", label: "Countries", path: "/settings" },
    { id: "category", label: "category", path: "/settings/category" },
    { id: "schedules", label: "Schedules", path: "/settings/schedules" },
    { id: "announcements", label: "Announcements", path: "/settings/announcements" },
    { id: "onboard-users", label: "Onboard Users", path: "/settings/onboard-users" },
    { id: "users", label: "Users", path: "/settings/users" },
    { id: "doc-type", label: "Doc Type", path: "/settings/doc-type" },
    { id: "roles", label: "Roles", path: "/settings/roles" },
    { id: "blocks", label: "Blocks", path: "/settings/blocks" },
  ];

  const getStatusBadge = (status: string) => {
    const base = "px-2 py-1 rounded-lg text-xs font-medium";
    switch (status.toLowerCase()) {
      case "inactive":
        return `${base} bg-red-100 text-red-700`;
      case "active":
        return `${base} bg-green-100 text-green-700`;
      default:
        return `${base} bg-gray-100 text-gray-700`;
    }
  };

  const handleTabClick = (tab: { id: string; path: string }) => {
    setActiveTab(tab.id);
    router.push(tab.path);
  };

  const handleDropdownToggle = (id: number) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  const handleAddEvent = () => {
    router.push('/settings/add-event');
  };

  return (
    <div className="flex flex-col w-full items-start gap-6 relative p-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-3 mb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab)}
            className={`px-6 py-3 rounded-full text-sm border font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-[#0e9145] text-white border-[#0e9145]"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <h1 className="font-bold text-black text-3xl leading-[43px]">
          Schedule and Events
        </h1>
        <button onClick={handleAddEvent} className="flex items-center gap-2 bg-[#0e9145] text-white px-6 py-3 rounded-lg text-sm font-medium shadow-sm">
          <Image
            src="/assets/icons/companies/add.svg"
            alt="Add"
            width={16}
            height={16}
          />
          Add Event
        </button>
      </div>

      {/* Table */}
      <div className="w-full bg-white border border-[#e4e7ec] shadow-sm rounded-xl overflow-hidden relative">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0e9145] text-white">
              {[
                "SN",
                "Event Title",
                "Description",
                "Start Date",
                "End Date",
                "Status",
                "Action",
              ].map((header, idx) => (
                <th
                  key={idx}
                  className={`${
                    idx === 0 ? "pl-6" : "pr-6"
                  } py-3 text-left text-sm font-semibold`}
                >
                  <div className="flex items-center gap-1.5">
                    {header}
                    <Image
                      src="/assets/icons/companies/chevrons-up-down.svg"
                      alt="Sort"
                      width={12}
                      height={12}
                    />
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {events.map((event) => (
              <tr key={event.id} className="border-b border-[#e4e7ec]">
                <td className="pl-6 pr-2.5 py-2.5 text-gray-900 text-sm">{event.id}</td>
                <td className="pr-2.5 py-2.5 text-gray-900 text-sm">{event.eventType}</td>
                <td className="pr-2.5 py-2.5 text-gray-900 text-sm">{event.description}</td>
                <td className="pr-2.5 py-2.5 text-gray-900 text-sm">{event.startDate}</td>
                <td className="pr-2.5 py-2.5 text-gray-900 text-sm">{event.endDate}</td>
                <td className="pr-2.5 py-2.5">
                  <span className={getStatusBadge(event.status)}>
                    {event.status}
                  </span>
                </td>
                <td className="pr-6 py-2.5 relative">
                  {/* More Icon */}
                  <button
                    onClick={() => handleDropdownToggle(event.id)}
                    className="p-2 rounded-full hover:bg-gray-100"
                  >
                    <Image
                      src="/assets/icons/companies/more.svg"
                      alt="More"
                      width={20}
                      height={20}
                    />
                  </button>

                  {/* Dropdown */}
                  {openDropdown === event.id && (
                    <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full">
                        <Image
                          src="/assets/icons/companies/eye2.svg"
                          alt="Activate"
                          width={16}
                          height={16}
                        />
                        Activate
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full">
                        <Image
                          src="/assets/icons/companies/edit.svg"
                          alt="Edit"
                          width={16}
                          height={16}
                        />
                        Edit
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-50 w-full">
                        <Image
                          src="/assets/icons/companies/trash.svg"
                          alt="Delete"
                          width={16}
                          height={16}
                        />
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}

            {/* Extra Space for 3 more rows */}
            <tr>
              <td colSpan={7}>
                <div className="h-28"></div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-3 pb-4 px-6 border-t border-[#e4e7ec] bg-white">
          <span className="text-sm text-gray-600">Page 1 of 10</span>
          <div className="flex gap-2">
            <button className="bg-white border border-[#cfd4dc] shadow-sm px-4 py-2 text-gray-700 text-sm rounded-lg">
              Previous
            </button>
            <button className="bg-white border border-[#cfd4dc] shadow-sm px-4 py-2 text-gray-700 text-sm rounded-lg">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleEventsPage;