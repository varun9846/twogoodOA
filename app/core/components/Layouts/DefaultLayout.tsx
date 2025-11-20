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
      {hide && (
        // <main>
        //   <div className="mx-auto max-w-screen-2xl p-0">{children}</div>
        // </main>
        <div className="flex h-screen overflow-hidden px-5 pt-5 print:!h-auto print:!overflow-visible print:!px-0 print:!pt-0">
          <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden print:!overflow-visible print:!min-h-0">
            <main>
              <div className="mx-auto max-w-screen-2xl p-0 print:!max-w-none">
                {children}
              </div>
            </main>
          </div>
        </div>
      )}
      {!hide && (
        <>
          {/* <!-- ===== Page Wrapper Start ===== --> */}
          <div className="flex h-screen overflow-hidden">
            {/* <!-- ===== Sidebar Start ===== --> */}
            <Sidebar
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
            />
            {/* <!-- ===== Sidebar End ===== --> */}

            {/* <!-- ===== Content Area Start ===== --> */}
            <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
              {/* <!-- ===== Header Start ===== --> */}
              <Header
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
              />
              {/* <!-- ===== Header End ===== --> */}

              {/* <!-- ===== Main Content Start ===== --> */}
              <main>
                <div className="mx-auto max-w-screen-2xl p-0">{children}</div>
              </main>
              {/* <!-- ===== Main Content End ===== --> */}
            </div>
            {/* <!-- ===== Content Area End ===== --> */}
          </div>
          {/* <!-- ===== Page Wrapper End ===== --> */}
        </>
      )}
    </>
  );
}
