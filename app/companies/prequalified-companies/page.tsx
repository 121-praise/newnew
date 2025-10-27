"use client";

import React, { useState } from "react";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { Card, CardContent } from "@/components/card";
import {
  Collapsible,
  CollapsibleTrigger,
} from "@/components/collapsible";
import { Input } from "@/components/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/Table";
import { useRouter } from "next/navigation";
import Image from "next/image";

const companyData = [
  {
    id: 1,
    name: "Maxfront Tech",
    type: "Single",
    rcNumber: "12345678",
    email: "maxfront@gmail.com",
    status: "Approved",
    action: false,
    details: {
      rcNumber: "2368856",
      tin: "12345678",
      contactPhone: "07088476682",
      website: "Not Set",
    },
  },
  {
    id: 2,
    name: "Maxfront Tech",
    type: "Single",
    rcNumber: "12345678",
    email: "maxfront@gmail.com",
    status: "Approved",
    action: true,
    details: {
      rcNumber: "2368856",
      tin: "12345678",
      contactPhone: "07088476682",
      website: "Not Set",
    },
  },
  {
    id: 3,
    name: "Maxfront Tech",
    type: "Single",
    rcNumber: "12345678",
    email: "maxfront@gmail.com",
    status: "Approved",
    action: true,
    details: {
      rcNumber: "2368856",
      tin: "12345678",
      contactPhone: "07088476682",
      website: "Not Set",
    },
  },
  {
    id: 4,
    name: "Maxfront Tech",
    type: "Single",
    rcNumber: "12345678",
    email: "maxfront@gmail.com",
    status: "Approved",
    action: true,
    details: {
      rcNumber: "2368856",
      tin: "12345678",
      contactPhone: "07088476682",
      website: "Not Set",
    },
  },
  {
    id: 5,
    name: "Maxfront Tech",
    type: "Single",
    rcNumber: "12345678",
    email: "maxfront@gmail.com",
    status: "Approved",
    action: false,
    details: {
      rcNumber: "2368856",
      tin: "12345678",
      contactPhone: "07088476682",
      website: "Not Set",
    },
  },
  {
    id: 6,
    name: "Maxfront Tech",
    type: "Single",
    rcNumber: "12345678",
    email: "maxfront@gmail.com",
    status: "Approved",
    action: false,
    details: {
      rcNumber: "2368856",
      tin: "12345678",
      contactPhone: "07088476682",
      website: "Not Set",
    },
  },
];

const tabOptions = [
  { value: "all", label: "All Companies" },
  { value: "registered", label: "Registered Companies" },
  { value: "prequalified", label: "Prequalified Companies" },
];

export default function DashboardHome() {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("prequalified");
  const router = useRouter();

  const toggleRowExpansion = (id: number) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    if (value === "all") {
      router.push("/companies");
    } else if (value === "registered") {
      router.push("/companies/registered-companies");
    } else if (value === "prequalified") {
      router.push("/companies/prequalified-companies");
    }
  };

  const handleViewCompany = (companyId: number) => {
    router.push(`/companies/company-info`);
  };

  return (
    <div className="flex flex-col w-full items-start gap-6 relative">
      <div className="flex flex-col w-full items-start gap-4 relative">
        <div className="flex items-center justify-between w-full">
          <h1 className="[font-family:'Inter',Helvetica] font-bold text-black text-4xl text-text text-[32px] tracking-[0] leading-[43.2px]">
            Prequalified Companies
          </h1>
          <Button className="h-auto bg-[#0e9145] hover:bg-[#0e9145]/90 text-white px-5 py-3 gap-1">
            <Image
              className="w-5 h-5"
              alt="Export"
              src="/assets/icons/companies/export.svg"
              width={20}
              height={20}
            />
            Export
          </Button>
        </div>

        <div className="flex items-start gap-4 w-full">
          <div className="relative flex-1">
            <div className="relative">
              <Input
                placeholder="Search"
                className="pl-3.5 pr-12 py-2.5 bg-white border-[#cfd4dc] shadow-[0px_1px_2px_#1018280d] [font-family:'Inter',Helvetica] font-normal text-[#667084] text-base"
              />
              <div className="absolute right-3.5 top-1/2 transform -translate-y-1/2 flex items-center gap-2 text-black">
                <Image
                  className="w-5 h-5 text-[#667084]"
                  alt="Search"
                  src="/assets/icons/companies/search.svg"  
                  width={20}
                  height={20}
                />
                search
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 w-[328px]">
            <div className="flex-1">
              <div className="relative">
                <Input
                  placeholder="From"
                  className="pl-3.5 pr-12 py-2.5 bg-white border-[#cfd4dc] shadow-shadow-xs [font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm"
                />
                <Image
                  className="absolute right-3.5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
                  alt="Calendar"
                  src="/assets/icons/companies/calender.svg"
                  width={20}
                  height={20}
                />
              </div>
            </div>
            <div className="flex-1">
              <div className="relative">
                <Input
                  placeholder="To"
                  className="pl-3.5 pr-12 py-2.5 bg-white border-[#cfd4dc] shadow-shadow-xs [font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm"
                />
                <Image
                  className="absolute right-3.5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
                  alt="Calendar"
                  src="/assets/icons/companies/calender.svg"
                  width={20}
                  height={20}
                />
              </div>
            </div>
          </div>

          <Select>
            <SelectTrigger className="w-[269px] bg-white border-[#cfd4dc] shadow-shadow-xs [font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm">
              <SelectValue placeholder="With Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            className="h-auto px-3 py-1.5 border-neutral-200 [font-family:'Inter',Helvetica] font-semibold text-[#8d8d8d] text-sm"
          >
            Filter
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between w-full">
        <div className="flex gap-2 flex-wrap">
          {tabOptions.map((tab) => (
            <button
              key={tab.value}
              onClick={() => handleTabChange(tab.value)}
              className={`px-4 py-2 rounded-full border text-sm transition-colors [font-family:'Inter',Helvetica] ${
                activeTab === tab.value
                  ? "bg-[#0e9145] text-white border-[#0e9145]"
                  : "bg-transparent text-gray-600 border-gray-200 hover:border-gray-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 w-[328px]">
          <Select>
            <SelectTrigger className="flex-1 bg-white border-[#cfd4dc] shadow-shadow-xs [font-family:'Inter',Helvetica] font-normal text-gray-500 text-sm">
              <SelectValue placeholder="Bulk Action" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="delete">Delete</SelectItem>
              <SelectItem value="approve">Approve</SelectItem>
              <SelectItem value="reject">Reject</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            className="h-auto px-3 py-1.5 border-neutral-200 [font-family:'Inter',Helvetica] font-semibold text-[#8d8d8d] text-sm"
          >
            Submit
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-start gap-[35px] w-full">
        <Card className="w-full bg-white border-[#e4e7ec] shadow-shadow-sm rounded-xl overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#0e9145] border-b-[1.11px] border-[#d2d6db] hover:bg-[#0e9145]">
                  <TableHead className="text-white font-semibold text-sm w-12 pl-4 pr-2.5">
                    SN
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[201px] pl-4 pr-2.5">
                    <div className="flex items-center gap-1.5">
                      Names
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[98px] pr-2.5">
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
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[131px] pr-2.5">
                    <div className="flex items-center gap-1.5">
                      RC Number
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[166px] pr-2.5">
                    <div className="flex items-center gap-1.5">
                      Email
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-24 pr-2.5">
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
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[135px] pr-2.5">
                    <div className="flex items-center gap-1.5">
                      Action
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/assets/icons/companies/chevrons-up-down.svg"
                        width={13.3}
                        height={13.3}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[135px] pr-2.5">
                    <div className="flex items-center gap-1.5">
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {companyData.map((company) => (
                  <React.Fragment key={company.id}>
                    <TableRow className="border-b-[1.11px] border-[#d2d6db]">
                      <TableCell className="pl-4 pr-2.5 py-3.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15.5px]">
                          {company.id}
                        </span>
                      </TableCell>
                      <TableCell className="pl-4 pr-2.5 py-3.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15.5px]">
                          {company.name}
                        </span>
                      </TableCell>
                      <TableCell className="pr-2.5 py-3.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15.5px]">
                          {company.type}
                        </span>
                      </TableCell>
                      <TableCell className="px-2.5 py-3.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15px]">
                          {company.rcNumber}
                        </span>
                      </TableCell>
                      <TableCell className="px-2.5 py-3.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15px]">
                          {company.email}
                        </span>
                      </TableCell>
                      <TableCell className="px-2.5 py-3.5">
                        <Badge className="bg-basic-white rounded-lg px-1.5 py-px relative overflow-hidden">
                          <div className="absolute inset-0 rounded-lg bg-[linear-gradient(270deg,rgba(208,249,190,1)_0%,rgba(173,233,241,1)_100%)] opacity-40" />
                          <span className="relative font-11-11-semib font-[number:var(--11-11-semib-font-weight)] text-[#0e9145] text-[length:var(--11-11-semib-font-size)] text-center tracking-[var(--11-11-semib-letter-spacing)] leading-[var(--11-11-semib-line-height)] [font-style:var(--11-11-semib-font-style)]">
                            Approved
                          </span>
                        </Badge>
                      </TableCell>
                      <TableCell className="px-2.5 py-3.5">
                        <div className="flex items-center gap-3">
                          <Image
                            className="w-5 h-5"
                            alt="Toggle"
                            src={
                              company.action
                                ? "/assets/icons/companies/toggle-on-circle.svg"
                                : "/assets/icons/companies/vector.svg"
                            }
                            width={20}
                            height={20}
                          />
                          <span className="[font-family:'Roboto',Helvetica] font-normal text-black text-sm">
                            {company.action ? "True" : "False"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="pr-2.5">
                        <Collapsible>
                          <CollapsibleTrigger
                            onClick={() => toggleRowExpansion(company.id)}
                            className="p-0 border-0 bg-transparent"
                          >
                            <Image
                              className="w-6 h-6"
                              alt="Expand"
                              src="/assets/icons/companies/arrow-square-down.svg"
                              width={24}
                              height={24}
                            />
                          </CollapsibleTrigger>
                        </Collapsible>
                      </TableCell>
                    </TableRow>
                    {expandedRow === company.id && (
                      <TableRow className="border-b border-neutral-200">
                        <TableCell colSpan={8} className="px-[91px] py-[25px]">
                          <div className="flex flex-col gap-6 w-full">
                            <div className="flex items-center justify-between w-full">
                              <div className="[font-family:'Roboto',Helvetica] font-normal text-neutral-600 text-base">
                                <span className="font-bold">
                                  RC Number
                                  <br />
                                </span>
                                <br />
                                {company.details.rcNumber}
                              </div>
                              <div className="[font-family:'Roboto',Helvetica] font-normal text-neutral-600 text-base">
                                <span className="font-bold">
                                  TIN
                                  <br />
                                </span>
                                <br />
                                {company.details.tin}
                              </div>
                              <div className="[font-family:'Roboto',Helvetica] font-normal text-neutral-600 text-base">
                                <span className="font-bold">
                                  Contact Phone
                                  <br />
                                  <br />
                                </span>
                                <a
                                  href={`tel:${company.details.contactPhone}`}
                                  className="underline"
                                >
                                  {company.details.contactPhone}
                                </a>
                              </div>
                              <div className="[font-family:'Roboto',Helvetica] font-normal text-neutral-600 text-base">
                                <span className="font-bold">
                                  Website
                                  <br />
                                </span>
                                <br />
                                {company.details.website}
                              </div>
                              <Image
                                className="w-6 h-6"
                                alt="Collapse"
                                src="/assets/icons/companies/arrow-square-down.svg"
                                width={24}
                                height={24}
                              />
                            </div>
                            <Image
                              className="w-full h-px object-cover"
                              alt="Divider"
                              src="/line-4.svg"
                              width={1}
                              height={1}
                            />
                            <div className="flex justify-end gap-[17px]">
                              <Button 
                                onClick={() => handleViewCompany(company.id)}
                                className="h-auto bg-[#0e9145] hover:bg-[#0e9145]/90 text-white px-3 py-1.5 gap-0.5"
                              >
                                <Image
                                  className="w-4 h-4"
                                  alt="View"
                                  src="/assets/icons/companies/eye.svg"
                                  width={16}
                                  height={16}
                                />
                                View
                              </Button>
                              <Button
                                variant="outline"
                                className="h-auto border-neutral-200 text-[#0e9145] px-3 py-1.5 gap-0.5"
                              >
                                <Image
                                  className="w-4 h-4"
                                  alt="Download"
                                  src="/assets/icons/companies/document-download.svg"
                                  width={16}
                                  height={16}
                                />
                                Download
                              </Button>
                              <Button
                                variant="ghost"
                                className="h-auto text-[#da1e28] px-3 py-1.5 gap-0.5 underline"
                              >
                                <Image
                                  className="w-5 h-5"
                                  alt="Delete"
                                  src="/assets/icons/companies/trash.svg"
                                  width={20}
                                  height={20}
                                />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>

            <div className="flex items-center justify-between pt-3 pb-4 px-6 border-t border-[#e4e7ec]">
              <span className="font-text-sm-medium font-[number:var(--text-sm-medium-font-weight)] text-gray-700 text-[length:var(--text-sm-medium-font-size)] tracking-[var(--text-sm-medium-letter-spacing)] leading-[var(--text-sm-medium-line-height)] [font-style:var(--text-sm-medium-font-style)]">
                Page 1 of 10
              </span>

              <div className="flex items-start gap-3">
                <Button
                  variant="outline"
                  className="h-auto bg-white border-[#cfd4dc] shadow-[0px_1px_2px_#1018280d] px-3.5 py-2 font-text-sm-semibold font-[number:var(--text-sm-semibold-font-weight)] text-gray-700 text-[length:var(--text-sm-semibold-font-size)] tracking-[var(--text-sm-semibold-letter-spacing)] leading-[var(--text-sm-semibold-line-height)] [font-style:var(--text-sm-semibold-font-style)]"
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  className="h-auto bg-white border-[#cfd4dc] shadow-[0px_1px_2px_#1018280d] px-3.5 py-2 font-text-sm-semibold font-[number:var(--text-sm-semibold-font-weight)] text-gray-700 text-[length:var(--text-sm-semibold-font-size)] tracking-[var(--text-sm-semibold-letter-spacing)] leading-[var(--text-sm-semibold-line-height)] [font-style:var(--text-sm-semibold-font-style)]"
                >
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}