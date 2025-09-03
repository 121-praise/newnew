// import DashboardNavbar from "@/components/dashboardNavbar";
import DashboardSidebar from "@/components/dashboardSidebar";
import React, { useEffect, useState } from "react";
import PrescriberNavbar from "../prescriberNavbar/page";
import { notification } from "antd";
import MembershipNavBar from "../MembershipNavBar/page";
// import { ReactBaseModel } from '../../models/ReactBase.class'
// import '../DashboardLayout/DashboardLayout.scss'

const PrescriberDashboardLayout = ({ children }) => {
  const [layoutCollapsed, setLayoutCollapsed] = useState(false);

  const toggleLayoutCollapsed = () => {
    setLayoutCollapsed(!layoutCollapsed);
  };

  const closeSidebar = () => {
    setLayoutCollapsed(false);
  };
  const user = JSON.parse(localStorage.getItem("user"));
  useEffect(() => {
    if (!user) {
      notification.error({
        duration: 4.5,
        message: "Unauthorized Access",
        description:
          "OOPS! You are not authorized to access this page, only a logged member can",
      });
      window.location = "/";
      return;
    } else if (user.role === "membership") {
      notification.error({
        duration: 4.5,
        message: "Unauthorized Access",
        description:
          "OOPS! You are not authorized to access this page, only a logged in physician can",
      });
      window.location = "/services/compounding";
    }
  }, [user?.role]);

  return (
    <>
      <div className="w-full sticky top-0 z-50 bg-white">
        <MembershipNavBar />
      </div>
      <div className="w-full px-[5%] lg:px-[6%] bg-[#F9F9F9] flex justify-center">
        <div className="w-full lg:bg-white lg:shadow-sm rounded-md  flex flex-col lg:flex-row justify-between my-[56px] ">
          <div className="w-full lg:w-[25%] lg:border-r-2 lg:border-gray-200">
            {/* <div
              id="sidebar-overlay"
              onClick={() => setLayoutCollapsed(false)}
            ></div> */}
            <div id="sidebar-container  w-full">
              <DashboardSidebar
                collapsed={layoutCollapsed}
                close={() => closeSidebar()}
              />
            </div>
          </div>
          <div
            id="main-content"
            className="relative overflow-x-hidden overflow-y-auto w-full lg:w-[75%] lg:px-[40px] py-[40px] lg:h-[983px]"
          >
            {/* <DashboardNavbar
          toggleLayoutCollapsed={() => toggleLayoutCollapsed()}
        /> */}

            <div className="w-full px-2 ml-auto">{children}</div>
          </div>
        </div>
      </div>
    </>
    // <div
    //   id="dashboard-layout"
    //   className={layoutCollapsed ? "collapsed" : "expanded"}
    // >
    // <PrescriberNavbar />
    // </div>
  );
};

export default PrescriberDashboardLayout;
