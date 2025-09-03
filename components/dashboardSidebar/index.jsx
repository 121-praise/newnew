/* eslint-disable react/jsx-no-duplicate-props */
import Link from "next/link";
import React, { useState, useEffect } from "react";
// import IklassLogo from "../../public/icons/logo 2.svg";
import { usePathname, useRouter } from "next/navigation";
import WhitePatientsIcon from "../../assets/svgs/white-patient-list-icon.svg";
import BlackPendingsPrescriptionIcon from "../../assets/svgs/black-pending-prescriptions-icon.svg";
import BlackPatientsIcon from "../../assets/svgs/black-patients-list-icon.svg";
import WhitePendingPrescriptionIcon from "../../assets/svgs/white-pending-prescription-icon.svg";
import WhiteReportIcon from "../../assets/svgs/white-report-icon.svg";
import BlackReportIcon from "../../assets/svgs/black-report-icon.svg";
import WhiteFormulationsIcon from "../../assets/svgs/white-formulations-icon.svg";
import BlackFormulationsIcon from "../../assets/svgs/black-formulation-icon.svg";
import Image from "next/image";

const PrescriberDashboardSidebar = ({ collapsed, close }) => {
  const router = useRouter();
  // console.log(router.path);
  const [currentPath, setCurrentPath] = useState("");

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const path = usePathname();

  const routes = [
    {
      id: 1,
      path: "/prescriber/prescriber_dashboard/patient-list",
      name: "Patient List",
      // icon: HomeIcon,
      children: [
        // {
        //   id: 2,
        //   path: "prescriber/prescriber_dashboard/create-new-patient",
        //   name: "Patient List",
        // },
        // {
        //   id: 3,
        //   path: "#",
        //   name: "Reports",
        // },
      ],
    },
    // {
    //   id: 2,
    //   path: "prescriber/prescriber_dashboard/create-new-patient",
    //   name: "Patient List",
    // },
    {
      id: 4,
      path: "/prescriber/prescriber_dashboard/pending_prescriptions",
      name: "Pending Prescriptions",
      // icon: LearningIcon,
    },
    {
      id: 12,
      path: "/prescriber/prescriber_dashboard/formulations",
      name: "Formulations",
      // icon: EngagementsIcon,
    },
    // {
    //   id: 11,
    //   path: "/dashboard/parents",
    //   name: "Parents",
    //   //   icon: WalletIcon,
    // },
    // {
    //   id: 17,
    //   path: "/dashboard/analytics",
    //   name: "Analytics",
    //   //   icon: InvoiceIcon,
    // },
    {
      id: 13,
      path: "/prescriber/prescriber_dashboard/reports",
      name: "Reports",
      // icon: NairaIcon,
    },
  ];

  const footerRoutes = [
    // {
    //   id: 14,
    //   path: "/settings",
    //   name: "Settings center",
    //   //   icon: HelpIcon,
    // },
    // {
    //   id: 15,
    //   path: "/help",
    //   name: "Help center",
    //   //   icon: HelpIcon,
    // },
  ];

  return (
    <nav
      id="dashboard-sidebar"
      className={`${
        collapsed ? "collapsed" : "expanded"
      } flex flex-col justify-between w-full `}
    >
      <button
        className="md:hidden text-xl p-2 transform translate-x-3 absolute right-4"
        onClick={() => close()}
      >
        &times;
      </button>

      <article className=" overflow-y-auto flex w-full justify-start">
        <ul className="   flex w-full justify-start">
          <div className="w-full ">
            {routes &&
              routes.map((route) => (
                <li className="" key={route.id}>
                  {route.name === "Patient List" ? (
                    <Link
                      href="/prescriber/prescriber_dashboard/patient-list"
                      className={`h-[80px] w-full flex items-center lg:justify-start pl-[32px] cursor-pointer              ${
                        path.includes(route.path) ? "bg-[#1DB07B]" : "bg-white"
                      }
                        `}
                      redirecthref={route.path}
                    >
                      <Image
                        src={
                          path.includes(route.path)
                            ? WhitePatientsIcon
                            : BlackPatientsIcon
                        }
                        width={24}
                        height={24}
                        alt={"Hero"}
                        className=""
                      />

                      <span
                        style={{ textDecoration: "none" }}
                        className={`text-base font-medium ml-2   hide-on-collapse" +
                          ${
                            path.includes(route.path)
                              ? "text-white"
                              : "text-[#2F3035]"
                          }
                        `}
                      >
                        {route.name}
                      </span>
                    </Link>
                  ) : route.name === "Pending Prescriptions" ? (
                    <Link
                      href="/prescriber/prescriber_dashboard/pending_prescriptions"
                      className={`h-[80px] w-full flex items-center lg:justify-start pl-[32px] cursor-pointer              ${
                        path.includes(route.path) ? "bg-[#1DB07B]" : "bg-white"
                      }
                        `}
                      redirecthref={route.path}
                    >
                      <Image
                        src={
                          path.includes(route.path)
                            ? WhitePendingPrescriptionIcon
                            : BlackPendingsPrescriptionIcon
                        }
                        width={24}
                        height={24}
                        alt={"Hero"}
                        className=""
                      />

                      {/* <span
                        style={{ textDecoration: "none" }}
                        className="link-item ml-[13px]  hide-on-collapse"
                      >
                        {route.name}
                      </span> */}
                      <span
                        style={{ textDecoration: "none" }}
                        className={`text-base font-medium ml-2   hide-on-collapse" +
                        ${
                          path.includes(route.path)
                            ? "text-white"
                            : "text-[#2F3035]"
                        }
                      `}
                      >
                        {route.name}
                      </span>
                    </Link>
                  ) : route.name === "Formulations" ? (
                    <Link
                      href={"/prescriber/prescriber_dashboard/formulations/0"}
                      className={`h-[80px] w-full flex items-center lg:justify-start pl-[32px] cursor-pointer              ${
                        path.includes(route.path) ? "bg-[#1DB07B]" : "bg-white"
                      }
                        `}
                      redirecthref={route.path}
                    >
                      <Image
                        src={
                          path.includes(route.path)
                            ? WhiteFormulationsIcon
                            : BlackFormulationsIcon
                        }
                        width={24}
                        height={24}
                        alt={"Hero"}
                        className=""
                      />
                      {/* {path.includes(route.path) ? (
                        <WhiteFormulationsIcon />
                      ) : (
                        <BlackFormulationsIcon />
                      )} */}
                      {/* <span className="link-item ml-[13px]  hide-on-collapse">
                        {route.name}
                      </span> */}
                      <span
                        style={{ textDecoration: "none" }}
                        className={`text-base font-medium ml-2   hide-on-collapse" +
                          ${
                            path.includes(route.path)
                              ? "text-white"
                              : "text-[#2F3035]"
                          }
                        `}
                      >
                        {route.name}
                      </span>
                    </Link>
                  ) : route.name === "Reports" ? (
                    <Link
                      href={"/prescriber/prescriber_dashboard/reports"}
                      className={`h-[80px] w-full flex items-center lg:justify-start pl-[32px] cursor-pointer              ${
                        path.includes(route.path) ? "bg-[#1DB07B]" : "bg-white"
                      }
                        `}
                      redirecthref={route.path}
                    >
                      <Image
                        src={
                          path.includes(route.path)
                            ? WhiteReportIcon
                            : BlackReportIcon
                        }
                        width={24}
                        height={24}
                        alt={"Hero"}
                        className=""
                      />
                      {/* {path.includes(route.path) ? (
                        <WhiteReportIcon />
                      ) : (
                        <BlackReportIcon />
                      )} */}
                      {/* <span className="link-item ml-[13px]  hide-on-collapse">
                        {route.name}
                      </span> */}
                      <span
                        style={{ textDecoration: "none" }}
                        className={`text-base font-medium ml-2   hide-on-collapse" +
                          ${
                            path.includes(route.path)
                              ? "text-white"
                              : "text-[#2F3035]"
                          }
                        `}
                      >
                        {route.name}
                      </span>
                    </Link>
                  ) : (
                    <Link
                      href={route.path}
                      className={`h-[80px] w-full flex items-center lg:justify-start pl-[32px] cursor-pointer              ${
                        path.includes(route.path) ? "bg-[#1DB07B]" : "bg-white"
                      }
                        `}
                      redirecthref={route.path}
                    >
                      {/* <ReactSVG
                        className={
                         path.includes(route.path) ? "svg-active" : "link-item"
                        }
                        src={route.icon}
                      ></ReactSVG> */}
                      <span className="link-item ml-[13px]  hide-on-collapse">
                        {route.name}
                      </span>
                    </Link>
                  )}

                  {/* {path.includes(route.path) && route?.children && (
                  <ul className="py-[10px] pl-[10px] bg-[#EEFFFB] mt-0.5">
                    {route?.children &&
                      route?.children.map((child) => (
                        <li key={child.id} className="pb-2">
                          <Link
                            href={child.path}
                            className={
                              path.includes(child.path)
                                ? "link-item__child-active hide-on-collapse"
                                : "hide-on-collapse link-item__child"
                            }
                          >
                            {child.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                )} */}
                </li>
              ))}
          </div>{" "}
        </ul>
      </article>

      {/* Start Footer */}
      <div className=" flex justify-start w-[70%]">
        <ul className="pb-10">
          {footerRoutes &&
            footerRoutes.map((route) => (
              <>
                <li className="mb-6" key={route.id}>
                  <Link
                    href={route.path}
                    className={
                      path.includes(route.path)
                        ? "link-item-active"
                        : "link-item"
                    }
                  >
                    {/* <ReactSVG
                      className={
                       path.includes(route.path) ? 'svg-active' : 'link-item'
                      }
                      src={route.icon}
                    ></ReactSVG> */}
                    <span className="link-item ml-[13px] mt-1 hide-on-collapse">
                      {route.name}
                    </span>
                  </Link>
                </li>
              </>
            ))}
          <li>
            {/* <div className="w-full">
              <div
                onClick={() => handleLogout()}
                className="flex items-center -ml-7  mt-5 cursor-pointer"
              >
                <span className="link-item ml-[13px] hide-on-collapse">
                  Logout
                </span>
              </div>
            </div> */}
          </li>
        </ul>
      </div>
      {/* End Footer */}
    </nav>
  );
};

export default PrescriberDashboardSidebar;
