"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import SidebarLinkGroup from "./SidebarLinkGroup";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { useSession } from "next-auth/react";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (arg: boolean) => void;
}

const Sidebar = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const session = useSession();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoadingSession, setIsLoadingSession] = useState(true);

  useEffect(() => {
    if (session && session.data && session.data.user.role) {
      setIsAdmin(session.data.user.role == "admin");
      setIsLoadingSession(false);
    } else {
      setIsLoadingSession(true);
    }
  }, [session]);

  const pathname = usePathname();

  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next");

  // Checks if a menu item should be active
  const isActive = (reportPath: string) =>
    pathname === reportPath ||
    (pathname === "/reports/filter-section" && nextParam === reportPath);

  const trigger = useRef<any>(null);
  const sidebar = useRef<any>(null);

  let storedSidebarExpanded = "true";

  const [sidebarExpanded, setSidebarExpanded] = useState(
    storedSidebarExpanded === null ? false : storedSidebarExpanded === "true"
  );

  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }: MouseEvent) => {
      if (!sidebar.current || !trigger.current) return;
      if (
        !sidebarOpen ||
        sidebar.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      setSidebarOpen(false);
    };
    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  });

  // close if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ key }: KeyboardEvent) => {
      if (!sidebarOpen || key !== "Escape") return;
      setSidebarOpen(false);
    };
    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  });

  useEffect(() => {
    localStorage.setItem("sidebar-expanded", sidebarExpanded.toString());
    if (sidebarExpanded) {
      document.querySelector("body")?.classList.add("sidebar-expanded");
    } else {
      document.querySelector("body")?.classList.remove("sidebar-expanded");
    }
  }, [sidebarExpanded]);

  return (
    <aside
      ref={sidebar}
      className={`absolute left-0 top-0 z-999 flex h-screen w-60 flex-col overflow-y-hidden bg-black duration-300 ease-linear dark:bg-boxdark lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
    >
      {/* <!-- SIDEBAR HEADER --> */}
      <div className="flex items-center justify-between gap-2 px-6 py-5.5 lg:py-6.5">
        <Image height={80} width={150} src={"/logo.png"} alt="Logo" />

        <button
          ref={trigger}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-controls="sidebar"
          aria-expanded={sidebarOpen}
          className="block lg:hidden"
        >
          <svg
            className="fill-current"
            width="20"
            height="18"
            viewBox="0 0 20 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 8.175H2.98748L9.36248 1.6875C9.69998 1.35 9.69998 0.825 9.36248 0.4875C9.02498 0.15 8.49998 0.15 8.16248 0.4875L0.399976 8.3625C0.0624756 8.7 0.0624756 9.225 0.399976 9.5625L8.16248 17.4375C8.31248 17.5875 8.53748 17.7 8.76248 17.7C8.98748 17.7 9.17498 17.625 9.36248 17.475C9.69998 17.1375 9.69998 16.6125 9.36248 16.275L3.02498 9.8625H19C19.45 9.8625 19.825 9.4875 19.825 9.0375C19.825 8.55 19.45 8.175 19 8.175Z"
              fill=""
            />
          </svg>
        </button>
      </div>
      {/* <!-- SIDEBAR HEADER --> */}

      <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear text-sm">
        {/* <!-- Sidebar Menu --> */}
        <nav className="mt-5 px-2 py-2 lg:mt-9 lg:px-3">
          {/* <!-- Menu Group --> */}
          <div>
            <h3 className="mb-4 ml-4 text-xs font-semibold text-bodydark2">
              MENU
            </h3>
            {isLoadingSession && (
              <h2 className="mb-4 ml-4 text-xs font-semibold text-bodydark2">
                Loading...
              </h2>
            )}
            {!isLoadingSession && (
              <ul className="mb-4 flex flex-col gap-1">
                {/* <!-- Menu Item Dasboard --> */}
                <li>
                  <Link
                    href="/"
                    className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/" && "bg-graydark dark:bg-meta-4"
                      }`}
                  >
                    <>
                      <Icon icon="carbon:dashboard" width={15} />
                      Dashboard
                    </>
                  </Link>
                </li>
                {/* <!-- Menu Item Calendar --> */}

                {/* <!-- Menu Item Profile --> */}
                {/* <li>
                  <Link
                    href="/users/profile"
                    className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname == "/users/profile" && "bg-graydark dark:bg-meta-4"
                    }`}
                  >
                    <>
                      <svg
                        className="fill-current"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9.0002 7.79065C11.0814 7.79065 12.7689 6.1594 12.7689 4.1344C12.7689 2.1094 11.0814 0.478149 9.0002 0.478149C6.91895 0.478149 5.23145 2.1094 5.23145 4.1344C5.23145 6.1594 6.91895 7.79065 9.0002 7.79065ZM9.0002 1.7719C10.3783 1.7719 11.5033 2.84065 11.5033 4.16252C11.5033 5.4844 10.3783 6.55315 9.0002 6.55315C7.62207 6.55315 6.49707 5.4844 6.49707 4.16252C6.49707 2.84065 7.62207 1.7719 9.0002 1.7719Z"
                          fill=""
                        />
                        <path
                          d="M10.8283 9.05627H7.17207C4.16269 9.05627 1.71582 11.5313 1.71582 14.5406V16.875C1.71582 17.2125 1.99707 17.5219 2.3627 17.5219C2.72832 17.5219 3.00957 17.2407 3.00957 16.875V14.5406C3.00957 12.2344 4.89394 10.3219 7.22832 10.3219H10.8564C13.1627 10.3219 15.0752 12.2063 15.0752 14.5406V16.875C15.0752 17.2125 15.3564 17.5219 15.7221 17.5219C16.0877 17.5219 16.3689 17.2407 16.3689 16.875V14.5406C16.2846 11.5313 13.8377 9.05627 10.8283 9.05627Z"
                          fill=""
                        />
                      </svg>
                      Profile
                    </>
                  </Link>
                </li> */}
                {/* <!-- Menu Item Profile --> */}

                {/* <!-- Menu Item Users --> */}
                {isAdmin && (
                  <li>
                    <Link
                      href="/users"
                      className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/users" && "bg-graydark dark:bg-meta-4"
                        }`}
                    >
                      <>
                        <Icon icon="wpf:usershield" width={18} />
                        Users
                      </>
                    </Link>
                  </li>
                )}

                {/* {isAdmin && (
                  <li>
                    <Link
                      href="/authsrv"
                      className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                        pathname == "/authsrv" && "bg-graydark dark:bg-meta-4"
                      }`}
                    >
                      <>
                        <Icon icon="mdi:shield-key-outline" width={18} />
                        Auth Server States
                      </>
                    </Link>
                  </li>
                )} */}

                {/* <SidebarLinkGroup
                    activeCondition={
                      pathname === "/users" || pathname.includes("users")
                    }
                  >
                    {(handleClick, open) => {
                      return (
                        <React.Fragment>
                          <Link
                            href="#"
                            className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                              (pathname === "/users" ||
                                pathname.includes("dashboard")) &&
                              "bg-graydark dark:bg-meta-4"
                            }`}
                            onClick={(e) => {
                              e.preventDefault();
                              sidebarExpanded
                                ? handleClick()
                                : setSidebarExpanded(true);
                            }}

                          >
                            <>
                              <Icon icon="wpf:usershield" width={18}/>
                              Users
                              <svg
                                className={`absolute right-4 top-1/2 -translate-y-1/2 fill-current ${
                                  open && "rotate-180"
                                }`}
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
                                  fill=""
                                />
                              </svg>
                            </>
                          </Link>
                          <div
                            className={`translate transform overflow-hidden ${
                              !open && "hidden"
                            }`}
                          >
                            <ul className="mb-5.5 mt-4 flex flex-col gap-1.5 pl-6">
                              <li>
                                <Link
                                  href="/"
                                  className={`group relative flex items-center gap-1.5 rounded-md px-4 font-medium text-bodydark2 duration-300 ease-in-out hover:text-white ${
                                    pathname === "/" && "text-white"
                                  }`}

                                >
                                  <>
                                    <Icon icon="basil:add-solid" />
                                    Add User
                                  </>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/"
                                  className={`group relative flex items-center gap-1.5 rounded-md px-4 font-medium text-bodydark2 duration-300 ease-in-out hover:text-white ${
                                    pathname === "/" && "text-white"
                                  }`}

                                >
                                  <>
                                    <Icon icon="line-md:list-3-twotone" />
                                    List Users
                                  </>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/"
                                  className={`group relative flex items-center gap-1.5 rounded-md px-4 font-medium text-bodydark2 duration-300 ease-in-out hover:text-white ${
                                    pathname === "/" && "text-white"
                                  }`}

                                >
                                  <>
                                    <Icon icon="line-md:search-twotone" />
                                    Find User
                                  </>
                                </Link>
                              </li>

                            </ul>
                          </div>
                        </React.Fragment>
                      );
                    }}
                  </SidebarLinkGroup> */}
                {/* <!-- Menu Item Users --> */}

                {/* <!-- Menu Item CP --> */}
                {isAdmin && (
                  <SidebarLinkGroup
                    activeCondition={
                      pathname === "/cp" || pathname.includes("cp")
                    }
                  >
                    {(handleClick, open) => {
                      return (
                        <React.Fragment>
                          <Link
                            href="#"
                            className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${(pathname === "/cp" ||
                              pathname.includes("/cp")) &&
                              "bg-graydark dark:bg-meta-4"
                              }`}
                            onClick={(e) => {
                              e.preventDefault();
                              sidebarExpanded
                                ? handleClick()
                                : setSidebarExpanded(true);
                            }}
                          >
                            <>
                              <Icon icon="hugeicons:web-design-01" />
                              Captive Portal
                              <svg
                                className={`absolute right-4 top-1/2 -translate-y-1/2 fill-current ${open && "rotate-180"
                                  }`}
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
                                  fill=""
                                />
                              </svg>
                            </>
                          </Link>
                          <div
                            className={`translate transform overflow-hidden ${!open && "hidden"
                              }`}
                          >
                            <ul className="mb-2 mt-2 flex flex-col gap-1 pl-5">
                              <li>
                                <Link
                                  href="/cp"
                                  className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/cp" &&
                                    "bg-graydark dark:bg-meta-4"
                                    }`}
                                >
                                  <>
                                    <Icon
                                      icon="fluent-color:design-ideas-48"
                                      width={15}
                                    />
                                    List Captive Portals
                                  </>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/cp/media"
                                  className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/network/plan" &&
                                    "bg-graydark dark:bg-meta-4"
                                    }`}
                                >
                                  <>
                                    <Icon
                                      icon="ic:baseline-perm-media"
                                      width={15}
                                    />
                                    Media
                                  </>
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </React.Fragment>
                      );
                    }}
                  </SidebarLinkGroup>
                )}
                {/* <!-- Menu Item Network --> */}

                {/* <!-- Menu Item Network --> */}
                {isAdmin && (
                  <SidebarLinkGroup
                    activeCondition={
                      pathname === "/network" || pathname.includes("network")
                    }
                  >
                    {(handleClick, open) => {
                      return (
                        <React.Fragment>
                          <Link
                            href="#"
                            className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${(pathname === "/network" ||
                              pathname.includes("/network")) &&
                              "bg-graydark dark:bg-meta-4"
                              }`}
                            onClick={(e) => {
                              e.preventDefault();
                              sidebarExpanded
                                ? handleClick()
                                : setSidebarExpanded(true);
                            }}
                          >
                            <>
                              <Icon icon="gis:earth-network-o" />
                              Network
                              <svg
                                className={`absolute right-4 top-1/2 -translate-y-1/2 fill-current ${open && "rotate-180"
                                  }`}
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
                                  fill=""
                                />
                              </svg>
                            </>
                          </Link>
                          <div
                            className={`translate transform overflow-hidden ${!open && "hidden"
                              }`}
                          >
                            <ul className="mb-2 mt-2 flex flex-col gap-1 pl-5">
                              <li>
                                <Link
                                  href="/network/sites"
                                  className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/network/sites" &&
                                    "bg-graydark dark:bg-meta-4"
                                    }`}
                                >
                                  <>
                                    <Icon icon="vaadin:server" width={15} />
                                    Sites Management
                                  </>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/network/vlans"
                                  className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/network/vlans" &&
                                    "bg-graydark dark:bg-meta-4"
                                    }`}
                                >
                                  <>
                                    <Icon
                                      icon="mdi:router-network-wireless"
                                      width={15}
                                    />
                                    Vlan Management
                                  </>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/network/vlanGroup"
                                  className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/network/vlanGroup" &&
                                    "bg-graydark dark:bg-meta-4"
                                    }`}
                                >
                                  <>
                                    <Icon
                                      icon="streamline-freehand:network"
                                      width={15}
                                    />
                                    Vlan Group
                                  </>
                                </Link>
                              </li>
                              <li>
                                <Link
                                  href="/network/plan"
                                  className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/network/plan" &&
                                    "bg-graydark dark:bg-meta-4"
                                    }`}
                                >
                                  <>
                                    <Icon
                                      icon="fluent-mdl2:diet-plan-notebook"
                                      width={15}
                                    />
                                    Plan Management
                                  </>
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </React.Fragment>
                      );
                    }}
                  </SidebarLinkGroup>
                )}


                {/* <!----------- Datahub section begins and is accessed by admins  --------------> */}
                {isAdmin && (
                  <SidebarLinkGroup
                    activeCondition={
                      pathname === "/data-source" || pathname.startsWith("/data-source")
                    }
                  >
                    {(handleClickDataSources, openDataSources) => (
                      <>
                        {/* Top level: DataSources */}
                        <Link
                          href="#"
                          className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${(pathname === "/data-source" || pathname.startsWith("/data-source")) &&
                            "bg-graydark dark:bg-meta-4"
                            }`}
                          onClick={(e) => {
                            e.preventDefault();
                            sidebarExpanded ? handleClickDataSources() : setSidebarExpanded(true);
                          }}
                        >
                          <Icon icon="mdi:database-outline" />
                          DataSources
                          <svg
                            className={`absolute right-4 top-1/2 -translate-y-1/2 fill-current ${openDataSources && "rotate-180"
                              }`}
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
                              fill=""
                            />
                          </svg>
                        </Link>

                        {/* DataSources children */}
                        <div className={`translate transform overflow-hidden ${!openDataSources && "hidden"}`}>
                          <ul className="mb-2 mt-2 flex flex-col gap-1 pl-5">

                            {/* Sub level: Datahub (collapsible) */}
                            <SidebarLinkGroup
                              activeCondition={pathname.startsWith("/data-source/datahub")}
                            >
                              {(handleClickDatahub, openDatahub) => (
                                <>
                                  <Link
                                    href="#"
                                    className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname.startsWith("/data-source/datahub") &&
                                      "bg-graydark dark:bg-meta-4"
                                      }`}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleClickDatahub();
                                    }}
                                  >
                                    <Icon icon="mdi:hub-outline" width={15} />
                                    Datahub
                                    <svg
                                      className={`absolute right-4 top-1/2 -translate-y-1/2 fill-current ${openDatahub && "rotate-180"
                                        }`}
                                      width="18"
                                      height="18"
                                      viewBox="0 0 20 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
                                        fill=""
                                      />
                                    </svg>
                                  </Link>

                                  {/* Datahub children */}
                                  <div className={`translate transform overflow-hidden ${!openDatahub && "hidden"}`}>
                                    <ul className="mb-2 mt-2 flex flex-col gap-1 pl-5">
                                      <li>
                                        <Link
                                          href="/data-source/datahub/sync-vlan"
                                          className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname === "/data-source/datahub/sync-vlan" &&
                                            "bg-graydark dark:bg-meta-4"
                                            }`}
                                        >
                                          <Icon icon="mdi:sync" width={15} />
                                          Sync VLAN
                                        </Link>
                                      </li>
                                    </ul>
                                  </div>
                                </>
                              )}
                            </SidebarLinkGroup>

                          </ul>
                        </div>
                      </>
                    )}
                  </SidebarLinkGroup>
                )}


                {/* <!-- Menu Item Network --> */}

                {/* <!-- Menu Item WiFi --> */}
                <SidebarLinkGroup
                  activeCondition={
                    pathname === "/wifi" || pathname.includes("wifi")
                  }
                >
                  {(handleClick, open) => {
                    return (
                      <React.Fragment>
                        <Link
                          href="#"
                          className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${(pathname === "/wifi" ||
                            pathname.includes("/wifi")) &&
                            "bg-graydark dark:bg-meta-4"
                            }`}
                          onClick={(e) => {
                            e.preventDefault();
                            sidebarExpanded
                              ? handleClick()
                              : setSidebarExpanded(true);
                          }}
                        >
                          <>
                            <Icon icon="material-symbols:network-manage" />
                            WiFi
                            <svg
                              className={`absolute right-4 top-1/2 -translate-y-1/2 fill-current ${open && "rotate-180"
                                }`}
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
                                fill=""
                              />
                            </svg>
                          </>
                        </Link>
                        <div
                          className={`translate transform overflow-hidden ${!open && "hidden"
                            }`}
                        >
                          <ul className="mb-3 mt-2 flex flex-col gap-1.5 pl-6">
                            <li>
                              <Link
                                href="/wifi/accounts"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/wifi/accounts" &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon icon="arcticons:wifiman" width={15} />
                                  Accounts Management
                                </>
                              </Link>
                            </li>

                            <li>
                              <Link
                                href="/wifi/sessions"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/wifi/sessions" &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon
                                    icon="simple-icons:stagetimer"
                                    width={15}
                                  />
                                  Sessions Management
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/wifi/exports"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${pathname == "/wifi/exports" &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon icon="game-icons:files" width={15} />
                                  Exports Management
                                </>
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </React.Fragment>
                    );
                  }}
                </SidebarLinkGroup>
                {/* <!-- Menu Item WiFi --> */}

                {/* <!-- Menu Item Reports --> */}
                {/* {isAdmin && (
                  <SidebarLinkGroup
                    activeCondition={
                      pathname === "/reports" || pathname.includes("reports")
                    }
                  >
                    {(handleClick, open) => {
                      return (
                        <React.Fragment>
                          <Link
                            href="#"
                            className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                              (pathname === "/reports" ||
                                pathname.includes("/reports")) &&
                              "bg-graydark dark:bg-meta-4"
                            }`}
                            onClick={(e) => {
                              e.preventDefault();
                              sidebarExpanded
                                ? handleClick()
                                : setSidebarExpanded(true);
                            }}
                          >
                            <>
                              <Icon icon="icon-park-twotone:analysis" />
                              Reports
                              <svg
                                className={`absolute right-4 top-1/2 -translate-y-1/2 fill-current ${
                                  open && "rotate-180"
                                }`}
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
                                  fill=""
                                />
                              </svg>
                            </>
                          </Link>
                          <div
                            className={`translate transform overflow-hidden ${
                              !open && "hidden"
                            }`}
                          >
                            <ul className="mb-2 mt-2 flex flex-col gap-1 pl-5">
                              <li>
                                <Link
                                  href="/reports/sessionUsage"
                                  className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                                    pathname == "/reports/sessionUsage" &&
                                    "bg-graydark dark:bg-meta-4"
                                  }`}
                                >
                                  <>
                                    <Icon
                                      icon="ix:dashboard-filled"
                                      width={15}
                                    />
                                    Session Usage
                                  </>
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </React.Fragment>
                      );
                    }}
                  </SidebarLinkGroup>
                )} */}
                {/* <!-- Menu Item Reports --> */}

                {/* <!-- Menu Item Usage Reports --> */}
                <SidebarLinkGroup
                  activeCondition={
                    pathname === "/reports" || pathname.includes("reports")
                  }
                >
                  {(handleClick, open) => {
                    return (
                      <React.Fragment>
                        <Link
                          href="#"
                          className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${(pathname === "/reports" ||
                            pathname.includes("/reports")) &&
                            "bg-graydark dark:bg-meta-4"
                            }`}
                          onClick={(e) => {
                            e.preventDefault();
                            sidebarExpanded
                              ? handleClick()
                              : setSidebarExpanded(true);
                          }}
                        >
                          <>
                            <Icon icon="mdi:file-multiple" />
                            Reports
                            <svg
                              className={`absolute right-4 top-1/2 -translate-y-1/2 fill-current ${open && "rotate-180"
                                }`}
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
                                fill=""
                              />
                            </svg>
                          </>
                        </Link>
                        <div
                          className={`translate transform overflow-hidden ${!open && "hidden"
                            }`}
                        >
                          <ul className="mb-2 mt-2 flex flex-col gap-1 pl-5">
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/usage-reports"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/usage-reports") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon
                                    icon="mdi:file-report-outline"
                                    width={15}
                                  />
                                  Usage Reports
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/overview-section"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/overview-section") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon
                                    icon="ant-design:fund-view-outlined"
                                    width={15}
                                  />
                                  Overview
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/data-consumption-graph"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/data-consumption-graph") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon
                                    icon="flat-color-icons:line-chart"
                                    width={15}
                                  />
                                  Data Consumption By Day
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/top-peak-hours-graph"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/top-peak-hours-graph") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon icon="tabler:chart-bar" width={15} />
                                  Top 10 Peak Hours
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/session-report-by-day"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/session-report-by-day") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon
                                    icon="ic:baseline-query-stats"
                                    width={15}
                                  />
                                  Session Report By Day
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/new-return-users-graph"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/new-return-users-graph") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon icon="tabler:users" width={15} />
                                  New vs Return Users
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/peak-hours-analysis"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/peak-hours-analysis") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon icon="tabler:clock-hour-4" width={15} />
                                  Peak Hours Analysis
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/os-analysis"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/os-analysis") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon
                                    icon="streamline-ultimate-color:analytics-pie-2"
                                    width={15}
                                  />
                                  OS Analysis
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/browser-analysis"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/browser-analysis") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon icon="mdi:web" width={15} />
                                  Browser Analysis
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/device-analysis"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/device-analysis") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon
                                    icon="tabler:device-analytics"
                                    width={15}
                                  />
                                  Device Analysis
                                </>
                              </Link>
                            </li>
                            <li>
                              <Link
                                href="/reports/filter-section?next=/reports/loggedIn-users"
                                className={`group relative flex text-sm items-center gap-1.5 rounded-sm px-2 py-1 font-normal text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${isActive("/reports/loggedIn-users") &&
                                  "bg-graydark dark:bg-meta-4"
                                  }`}
                              >
                                <>
                                  <Icon icon="mdi:account-check" width={15} />
                                  Logged-in Users
                                </>
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </React.Fragment>
                    );
                  }}
                </SidebarLinkGroup>
                {/* <!-- Menu Item Usage Reports --> */}

                {/* <!-- Menu Item Settings --> */}
                {/* <li>
                  <Link
                    href="/settings"
                    className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                      pathname.includes("settings") &&
                      "bg-graydark dark:bg-meta-4"
                    }`}

                  >
                    <>
                      <svg
                        className="fill-current"
                        width="18"
                        height="19"
                        viewBox="0 0 18 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g clipPath="url(#clip0_130_9763)">
                          <path
                            d="M17.0721 7.30835C16.7909 6.99897 16.3971 6.83022 15.9752 6.83022H15.8909C15.7502 6.83022 15.6377 6.74585 15.6096 6.63335C15.5815 6.52085 15.5252 6.43647 15.4971 6.32397C15.4409 6.21147 15.4971 6.09897 15.5815 6.0146L15.6377 5.95835C15.9471 5.6771 16.1159 5.28335 16.1159 4.86147C16.1159 4.4396 15.9752 4.04585 15.6659 3.73647L14.569 2.61147C13.9784 1.99272 12.9659 1.9646 12.3471 2.58335L12.2627 2.6396C12.1784 2.72397 12.0377 2.7521 11.8971 2.69585C11.7846 2.6396 11.6721 2.58335 11.5315 2.55522C11.3909 2.49897 11.3065 2.38647 11.3065 2.27397V2.13335C11.3065 1.26147 10.6034 0.55835 9.73148 0.55835H8.15648C7.7346 0.55835 7.34085 0.7271 7.0596 1.00835C6.75023 1.31772 6.6096 1.71147 6.6096 2.10522V2.21772C6.6096 2.33022 6.52523 2.44272 6.41273 2.49897C6.35648 2.5271 6.32835 2.5271 6.2721 2.55522C6.1596 2.61147 6.01898 2.58335 5.9346 2.49897L5.87835 2.4146C5.5971 2.10522 5.20335 1.93647 4.78148 1.93647C4.3596 1.93647 3.96585 2.0771 3.65648 2.38647L2.53148 3.48335C1.91273 4.07397 1.8846 5.08647 2.50335 5.70522L2.5596 5.7896C2.64398 5.87397 2.6721 6.0146 2.61585 6.09897C2.5596 6.21147 2.53148 6.29585 2.47523 6.40835C2.41898 6.52085 2.3346 6.5771 2.19398 6.5771H2.1096C1.68773 6.5771 1.29398 6.71772 0.984604 7.0271C0.675229 7.30835 0.506479 7.7021 0.506479 8.12397L0.478354 9.69897C0.450229 10.5708 1.15335 11.274 2.02523 11.3021H2.1096C2.25023 11.3021 2.36273 11.3865 2.39085 11.499C2.4471 11.5833 2.50335 11.6677 2.53148 11.7802C2.5596 11.8927 2.53148 12.0052 2.4471 12.0896L2.39085 12.1458C2.08148 12.4271 1.91273 12.8208 1.91273 13.2427C1.91273 13.6646 2.05335 14.0583 2.36273 14.3677L3.4596 15.4927C4.05023 16.1115 5.06273 16.1396 5.68148 15.5208L5.76585 15.4646C5.85023 15.3802 5.99085 15.3521 6.13148 15.4083C6.24398 15.4646 6.35648 15.5208 6.4971 15.549C6.63773 15.6052 6.7221 15.7177 6.7221 15.8302V15.9427C6.7221 16.8146 7.42523 17.5177 8.2971 17.5177H9.8721C10.744 17.5177 11.4471 16.8146 11.4471 15.9427V15.8302C11.4471 15.7177 11.5315 15.6052 11.644 15.549C11.7002 15.5208 11.7284 15.5208 11.7846 15.4927C11.9252 15.4365 12.0377 15.4646 12.1221 15.549L12.1784 15.6333C12.4596 15.9427 12.8534 16.1115 13.2752 16.1115C13.6971 16.1115 14.0909 15.9708 14.4002 15.6615L15.5252 14.5646C16.144 13.974 16.1721 12.9615 15.5534 12.3427L15.4971 12.2583C15.4127 12.174 15.3846 12.0333 15.4409 11.949C15.4971 11.8365 15.5252 11.7521 15.5815 11.6396C15.6377 11.5271 15.7502 11.4708 15.8627 11.4708H15.9471H15.9752C16.819 11.4708 17.5221 10.7958 17.5502 9.92397L17.5784 8.34897C17.5221 8.01147 17.3534 7.5896 17.0721 7.30835ZM16.2284 9.9521C16.2284 10.1208 16.0877 10.2615 15.919 10.2615H15.8346H15.8065C15.1596 10.2615 14.569 10.6552 14.344 11.2177C14.3159 11.3021 14.2596 11.3865 14.2315 11.4708C13.9784 12.0333 14.0909 12.7365 14.5409 13.1865L14.5971 13.2708C14.7096 13.3833 14.7096 13.5802 14.5971 13.6927L13.4721 14.7896C13.3877 14.874 13.3034 14.874 13.2471 14.874C13.1909 14.874 13.1065 14.874 13.0221 14.7896L12.9659 14.7052C12.5159 14.2271 11.8409 14.0865 11.2221 14.3677L11.1096 14.424C10.4909 14.6771 10.0971 15.2396 10.0971 15.8865V15.999C10.0971 16.1677 9.95648 16.3083 9.78773 16.3083H8.21273C8.04398 16.3083 7.90335 16.1677 7.90335 15.999V15.8865C7.90335 15.2396 7.5096 14.649 6.89085 14.424C6.80648 14.3958 6.69398 14.3396 6.6096 14.3115C6.3846 14.199 6.1596 14.1708 5.9346 14.1708C5.54085 14.1708 5.1471 14.3115 4.83773 14.6208L4.78148 14.649C4.66898 14.7615 4.4721 14.7615 4.3596 14.649L3.26273 13.524C3.17835 13.4396 3.17835 13.3552 3.17835 13.299C3.17835 13.2427 3.17835 13.1583 3.26273 13.074L3.31898 13.0177C3.7971 12.5677 3.93773 11.8646 3.6846 11.3021C3.65648 11.2177 3.62835 11.1333 3.5721 11.049C3.3471 10.4583 2.7846 10.0365 2.13773 10.0365H2.05335C1.8846 10.0365 1.74398 9.89585 1.74398 9.7271L1.7721 8.1521C1.7721 8.0396 1.82835 7.98335 1.85648 7.9271C1.8846 7.89897 1.96898 7.84272 2.08148 7.84272H2.16585C2.81273 7.87085 3.40335 7.4771 3.65648 6.88647C3.6846 6.8021 3.74085 6.71772 3.76898 6.63335C4.0221 6.07085 3.9096 5.36772 3.4596 4.91772L3.40335 4.83335C3.29085 4.72085 3.29085 4.52397 3.40335 4.41147L4.52835 3.3146C4.61273 3.23022 4.6971 3.23022 4.75335 3.23022C4.8096 3.23022 4.89398 3.23022 4.97835 3.3146L5.0346 3.39897C5.4846 3.8771 6.1596 4.01772 6.77835 3.7646L6.89085 3.70835C7.5096 3.45522 7.90335 2.89272 7.90335 2.24585V2.13335C7.90335 2.02085 7.9596 1.9646 7.98773 1.90835C8.01585 1.8521 8.10023 1.82397 8.21273 1.82397H9.78773C9.95648 1.82397 10.0971 1.9646 10.0971 2.13335V2.24585C10.0971 2.89272 10.4909 3.48335 11.1096 3.70835C11.194 3.73647 11.3065 3.79272 11.3909 3.82085C11.9815 4.1021 12.6846 3.9896 13.1627 3.5396L13.2471 3.48335C13.3596 3.37085 13.5565 3.37085 13.669 3.48335L14.7659 4.60835C14.8502 4.69272 14.8502 4.7771 14.8502 4.83335C14.8502 4.8896 14.8221 4.97397 14.7659 5.05835L14.7096 5.1146C14.2034 5.53647 14.0627 6.2396 14.2877 6.8021C14.3159 6.88647 14.344 6.97085 14.4002 7.05522C14.6252 7.64585 15.1877 8.06772 15.8346 8.06772H15.919C16.0315 8.06772 16.0877 8.12397 16.144 8.1521C16.2002 8.18022 16.2284 8.2646 16.2284 8.3771V9.9521Z"
                            fill=""
                          />
                          <path
                            d="M9.00029 5.22705C6.89092 5.22705 5.17529 6.94268 5.17529 9.05205C5.17529 11.1614 6.89092 12.8771 9.00029 12.8771C11.1097 12.8771 12.8253 11.1614 12.8253 9.05205C12.8253 6.94268 11.1097 5.22705 9.00029 5.22705ZM9.00029 11.6114C7.59404 11.6114 6.44092 10.4583 6.44092 9.05205C6.44092 7.6458 7.59404 6.49268 9.00029 6.49268C10.4065 6.49268 11.5597 7.6458 11.5597 9.05205C11.5597 10.4583 10.4065 11.6114 9.00029 11.6114Z"
                            fill=""
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_130_9763">
                            <rect
                              width="18"
                              height="18"
                              fill="white"
                              transform="translate(0 0.052124)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                      Settings
                    </>
                  </Link>
                </li> */}
                {/* <!-- Menu Item Settings --> */}
              </ul>
            )}
          </div>

          {/* <!-- Others Group --> */}
          {/* <div>
            <h3 className="mb-4 ml-4 text-xs font-semibold text-bodydark2">
              Reports
            </h3>

            <ul className="flex flex-col gap-1.5">
              <li>
                <Link
                  href="/Sessions"
                  className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                    pathname.includes("Sessions") &&
                    "bg-graydark dark:bg-meta-4"
                  }`}
                >
                  <>
                    <Icon icon="mdi:report-scatter-plot-hexbin" />
                    Report for Session Usage
                  </>
                </Link>
              </li>
            </ul>

            <ul className="flex flex-col gap-1.5">
              <li>
                <Link
                  href="/devices"
                  className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                    pathname.includes("devices") && "bg-graydark dark:bg-meta-4"
                  }`}
                >
                  <>
                    <Icon icon="material-symbols:devices-other-outline-rounded" />
                    Report for Devices
                  </>
                </Link>
              </li>
            </ul>

            <ul className="flex flex-col gap-1.5">
              <li>
                <Link
                  href="/summery"
                  className={`group relative flex items-center gap-1.5 rounded-sm px-2 py-2 font-medium text-bodydark1 duration-300 ease-in-out hover:bg-graydark dark:hover:bg-meta-4 ${
                    pathname.includes("summery") && "bg-graydark dark:bg-meta-4"
                  }`}
                >
                  <>
                    <Icon icon="line-md:document-report-twotone" />
                    Session Summary Report
                  </>
                </Link>
              </li>
            </ul>
          </div> */}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
