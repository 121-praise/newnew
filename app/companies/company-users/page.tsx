"use client";

import React, { useState } from "react";
import { Button } from "@/components/button";
import { useParams } from "next/navigation";
import { Card, CardContent } from "@/components/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/Table";
import Image from "next/image";
import {
  Collapsible,
  CollapsibleTrigger,
} from "@/components/collapsible";

const CompanyUsers: React.FC = () => {
  const params = useParams();
  const id = params?.id || "1";

  type User = {
    id: number;
    sn: string;
    firstName: string;
    lastName: string;
    email: string;
    country: string;
    state: string;
    city: string;
    action: string;
    details?: {
      phone?: string;
      address?: string;
    };
  };

  const users: User[] = [
    {
      id: 1,
      sn: "1",
      firstName: "Thomas",
      lastName: "Onalo",
      email: "thomasonalo@gmail.com",
      country: "Nigeria",
      state: "Lagos",
      city: "Ikeja",
      action: "***",
      details: {
        phone: "08012345678",
        address: "123 Main St, Ikeja",
      },
    },
    {
      id: 2,
      sn: "2",
      firstName: "Thomas",
      lastName: "Onalo",
      email: "thomasonalo@gmail.com",
      country: "Nigeria",
      state: "Lagos",
      city: "Ikeja",
      action: "***",
      details: {
        phone: "08087654321",
        address: "456 Side Rd, Ikeja",
      },
    },
    {
      id: 3,
      sn: "3",
      firstName: "Thomas",
      lastName: "Onalo",
      email: "thomasonalo@gmail.com",
      country: "Nigeria",
      state: "Lagos",
      city: "Ikeja",
      action: "***",
      details: {
        phone: "08011223344",
        address: "789 Market St, Ikeja",
      },
    },
    {
      id: 4,
      sn: "4",
      firstName: "Thomas",
      lastName: "Onalo",
      email: "thomasonalo@gmail.com",
      country: "Nigeria",
      state: "Lagos",
      city: "Ikeja",
      action: "***",
      details: {
        phone: "08099887766",
        address: "321 Broad St, Ikeja",
      },
    },
  ];

  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  const toggleRowExpansion = (id: number) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      <div className="mb-3">
        <Button
          className="flex items-center text-gray-600 hover:text-gray-800"
          onClick={() => window.location.href = "/companies/company-info"}
        >
          <span className="mr-2">&lt;</span> Back
        </Button>
      </div>

      <h1 className="[font-family:'Inter',Helvetica] font-bold text-black text-4xl text-text text-[32px] tracking-[0] leading-[43.2px] mb-6">
        Company Users
      </h1>

      <div className="flex flex-col items-start gap-[35px] w-full">
        <Card className="w-full bg-white border-[#e4e7ec] shadow-shadow-sm rounded-xl overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#0e9145] border-b-[1.11px] border-[#d2d6db] hover:bg-[#0e9145]">
                  <TableHead className="text-white font-semibold text-sm w-12 pl-4 pr-2.5 py-2">
                    SN
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[130px] pl-4 pr-2.5 py-2">
                    <div className="flex items-center gap-1.5">
                      First Name
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/icon-chevrons-up-down.svg"
                        width={13}
                        height={13}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[70px] pr-2.5 py-2">
                    <div className="flex items-center gap-1.5">
                      Last Name
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/icon-chevrons-up-down.svg"
                        width={13}
                        height={13}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[131px] pr-2.5 py-2">
                    <div className="flex items-center gap-1.5">
                      Email
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/icon-chevrons-up-down.svg"
                        width={13}
                        height={13}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[166px] pr-2.5 py-2">
                    <div className="flex items-center gap-1.5">
                      Country
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/icon-chevrons-up-down.svg"
                        width={13}
                        height={13}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-24 pr-2.5 py-2">
                    <div className="flex items-center gap-1.5">
                      State
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/icon-chevrons-up-down.svg"
                        width={13}
                        height={13}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[135px] pr-2.5 py-2">
                    <div className="flex items-center gap-1.5">
                      City
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/icon-chevrons-up-down.svg"
                        width={13}
                        height={13}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="text-white font-semibold text-sm w-[135px] pr-2.5 py-2">
                    <div className="flex items-center gap-1.5">
                      Action
                      <Image
                        className="w-[13.3px] h-[13.3px]"
                        alt="Sort"
                        src="/icon-chevrons-up-down.svg"
                        width={13}
                        height={13}
                      />
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user, index) => (
                  <React.Fragment key={user.id}>
                    <TableRow className="border-b-[1.11px] border-[#d2d6db]">
                      <TableCell className="pl-4 pr-2.5 py-1.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15.5px]">
                          {user.sn}
                        </span>
                      </TableCell>
                      <TableCell className="pl-4 pr-2.5 py-1.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15.5px]">
                          {user.firstName}
                        </span>
                      </TableCell>
                      <TableCell className="pr-2.5 py-1.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15.5px]">
                          {user.lastName}
                        </span>
                      </TableCell>
                      <TableCell className="px-2.5 py-1.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15px]">
                          {user.email}
                        </span>
                      </TableCell>
                      <TableCell className="px-2.5 py-1.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15px]">
                          {user.country}
                        </span>
                      </TableCell>
                      <TableCell className="px-2.5 py-1.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15px]">
                          {user.state}
                        </span>
                      </TableCell>
                      <TableCell className="px-2.5 py-1.5">
                        <span className="[font-family:'Inter',Helvetica] font-normal text-[#090a0b] text-[15px]">
                          {user.city}
                        </span>
                      </TableCell>
                      <TableCell className="pr-2.5">
                        <Collapsible>
                          <CollapsibleTrigger
                            onClick={() => toggleRowExpansion(user.id)}
                            className="p-0 border-0 bg-transparent"
                          >
                            <Image
                              className="w-6 h-6"
                              alt="Expand"
                              src="/vuesax-outline-arrow-square-down.svg"
                              width={24}
                              height={24}
                            />
                          </CollapsibleTrigger>
                        </Collapsible>
                      </TableCell>
                    </TableRow>
                    {expandedRow === user.id && (
                      <TableRow className="border-b border-neutral-200">
                        <TableCell colSpan={8} className="px-[91px] py-[25px]">
                          <div className="flex flex-col gap-6 w-full">
                            <div className="flex items-center justify-between w-full">
                              <div className="[font-family:'Roboto',Helvetica] font-normal text-neutral-600 text-base">
                                <span className="font-bold">
                                  Phone
                                  <br />
                                </span>
                                <br />
                                {user.details?.phone || "N/A"}
                              </div>
                              <div className="[font-family:'Roboto',Helvetica] font-normal text-neutral-600 text-base">
                                <span className="font-bold">
                                  Address
                                  <br />
                                </span>
                                <br />
                                {user.details?.address || "N/A"}
                              </div>
                              <Image
                                className="w-6 h-6"
                                alt="Collapse"
                                src="/vuesax-outline-arrow-square-down-4.svg"
                                width={24}
                                height={24}
                              />
                            </div>
                            <Image
                              className="w-full h-px object-cover"
                              alt="Divider"
                              src="/line-4.svg"
                              width={1000}
                              height={1}
                            />
                            <div className="flex justify-end gap-[17px]">
                              <Button className="h-auto bg-[#0e9145] hover:bg-[#0e9145]/90 text-white px-3 py-1.5 gap-0.5">
                                <Image
                                  className="w-4 h-4"
                                  alt="View"
                                  src="/eye-icon.svg"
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
                                  src="/download-icon.svg"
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
                                  src="/trash-icon.svg"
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
                    {user.sn === "4" && (
                      <TableRow>
                        <TableCell colSpan={8} className="h-6"></TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>

            <div className="flex items-center justify-between pt-3 pb-4 px-6 border-t border-[#e4e7ec]">
              <span className="text-sm text-gray-600">Page 1 of 10</span>
              <div className="flex space-x-2">
                <button className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800">Previous</button>
                <button className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800">Next</button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CompanyUsers;