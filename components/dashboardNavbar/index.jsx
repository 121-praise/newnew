import { useRouter } from "next/router";
import React, { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { IklassSelect } from "../base/select";
import DropdownIcon from "../../public/icons/dropdown.svg";
import NotificationIcon from "../../public/icons/notification-bell.svg";
import { IklassInput } from "../base/input";
import Image from "next/image";
import NavBarDropdownModal from "@/modals/navbar -dropdown-modal";
import ProfileImage from "../../public/icons/profile-svgrepo-com.svg";
// import StringUtils from "../../utils/StringUtils";
// import { AppRoutes } from "../../enums/Routes";

const DashboardNavbar = ({ toggleLayoutCollapsed }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const NavBarDropdownModalRef = useRef();
  const user = useSelector((state) => state.user.value);
  const showNavBarDropdownModal = () => {
    NavBarDropdownModalRef.current.style.display = "block";
  };

  const hideNavBarDropdownModal = () => {
    NavBarDropdownModalRef.current.style.display = "none";
  };

  const router = useRouter();

  return (
    <nav className="  z-10  px-9  ">
      <div className="flex w-full lg:justify-end items-center h-[86px]">
        <button
          onClick={() => toggleLayoutCollapsed()}
          className="block md:hidden cursor-pointer text-gray-500 py-2 px-3 transform -translate-x-3 mt-4"
        >
          <svg height="16" width="16" role="img" viewBox="0 0 448 512">
            <path
              fill="currentColor"
              d="M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"
            ></path>
          </svg>
        </button>
        <div className="hidden lg:flex  space-x-3 justify-between items-center  ">
          {/* <div className="-mb-6">
            <IklassInput className={"w-[280px] bg-grey-100"} />
          </div> */}
          <div>
            <NotificationIcon />
          </div>
          <div className="flex  space-x-3 items-center">
            <div>
              <h1 className="font-medium mt-3 text-base text-center text-[#1B1464] capitalize">
                {user.first_name} {user.last_name}
              </h1>
              <h1 className="font-medium -mt-2 text-sm text-center text-[#1B1464] capitalize">
                {user.role}
              </h1>
            </div>
            {/* <Image src="/images/profile_pic.png" width={50} height={90} /> */}
            {user.profile_image ? (
              <Image
                src={user.profile_image}
                width={100}
                height={100}
                style={{ width: 50, height: 50, borderRadius: 100 }}
                alt={"iklass profile image"}
              />
            ) : (
              <ProfileImage />
            )}
            <DropdownIcon
              className="cursor-pointer"
              onClick={() => {
                // setShowResources(true);
                showNavBarDropdownModal();
              }}
            />
          </div>
        </div>
      </div>
      <div
        ref={NavBarDropdownModalRef}
        className="fixed hidden flex w-full lg:ml-[64%] lg:ml-[66%] -mt-10  justify-end  z-10  "
        onMouseLeave={hideNavBarDropdownModal}
        onClick={hideNavBarDropdownModal}
      >
        <NavBarDropdownModal
        // ={}
        // showModal={showNavBarDropdownModal}
        />
      </div>
    </nav>
  );
};

export default DashboardNavbar;
