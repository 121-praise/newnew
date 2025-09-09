import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import UserImage from "../../public/assets/images/auth/user-image.png"


const DashboardNavbar = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <nav className="z-10 lg:px-9">
      <div className="flex w-full items-center h-[70px]  lg:h-[80px] justify-end lg:justify-between">
        <div className="bg-[#34A853]  w-full h-[70px] px-3 flex lg:hidden items-center px justify-between">
          <div className="flex flex-row items-center ">
            <Image
              alt="Company Logo"
              src='/assets/images/auth/company-logo.png'
              width={100}
              height={100}
              unoptimized
              className='w-[48px] h-[48px] rounded-full'
            />
            <div className="flex ml-2 w-[173px] flex-wrap">
              <h1 className="font-medium text-[12px] text-white">NUPRC Electronic Document Management System (EDMS)</h1>
            </div>
          </div>
            <button
              onClick={toggleSidebar}
              className="block lg:hidden cursor-pointer text-white py-2 "
            >
              <svg height="20" width="20" viewBox="0 0 448 512">
                <path
                  fill="currentColor"
                  d="M16 132h416c8.8 0 16-7.2 16-16V76c0-8.8-7.2-16-16-16H16C7.2 60 0 67.2 0 76v40c0 8.8 7.2 16 16 16zm0 
                    160h416c8.8 0 16-7.2 16-16v-40c0-8.8-7.2-16-16-16H16c-8.8 0-16 
                    7.2-16 16v40c0 8.8 7.2 16 16 16zm0 
                    160h416c8.8 0 16-7.2 16-16v-40c0-8.8-7.2-16-16-16H16c-8.8 
                    0-16 7.2-16 16v40c0 8.8 7.2 16 16 16z"
                />
              </svg>
            </button>
        </div>
      

        <div className="hidden lg:flex w-full justify-between items-center">
          <h1 className="font-bold text-[20px] text-[#135E35]">
            THE 2025 BID ROUND PORTAL
          </h1>
          <Image alt="user image" src={UserImage} className="h-[24px] w-[24px]" />
        </div>
      </div>
    </nav>
  );
};

export default DashboardNavbar;