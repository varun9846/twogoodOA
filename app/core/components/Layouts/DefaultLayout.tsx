"use client";
import React, { useState, ReactNode } from "react";
import Sidebar from "../Sidebar";
import Header from "../Header";

export default function DefaultLayout({
  children,
  hide = false,
}: {
  children: React.ReactNode;
  hide?: Boolean;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      {/* <!-- ===== Page Wrapper Start ===== --> */}
      <div
        className={`flex h-screen overflow-hidden ${hide ? " px-5 pt-5 print:!h-auto print:!overflow-visible print:!px-0 print:!pt-0" : ""} `}
      >
        {/* <!-- ===== Sidebar Start ===== --> */}
        <div className={hide ? "hidden" : "block"}>
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        </div>

        {/* <!-- ===== Sidebar End ===== --> */}

        {/* <!-- ===== Content Area Start ===== --> */}
        <div
          className={`relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden ${hide ? " print:!overflow-visible print:!min-h-0" : ""} `}
        >
          {/* <!-- ===== Header Start ===== --> */}
          <div className={hide ? "hidden" : "block"}>
            <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          </div>
          {/* <!-- ===== Header End ===== --> */}

          {/* <!-- ===== Main Content Start ===== --> */}
          <main>
            <div
              className={`mx-auto max-w-screen-2xl p-0 ${hide ? " print:!max-w-none" : ""} `}
            >
              {children}
            </div>
          </main>
          {/* <!-- ===== Main Content End ===== --> */}
        </div>
        {/* <!-- ===== Content Area End ===== --> */}
      </div>
      {/* <!-- ===== Page Wrapper End ===== --> */}
    </>
  );
}
