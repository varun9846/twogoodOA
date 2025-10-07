"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import DataConsumptionChart from "@/app/core/components/Charts/DataConsumptionChart";
import PeakHoursChart from "@/app/core/components/Charts/PeakHoursChart";
import SessionByDayChart from "@/app/core/components/Charts/SessionByDayChart";
import NewReturnChart from "@/app/core/components/Charts/NewReturnChart";
import PeakHoursAnalysisChart from "@/app/core/components/Charts/PeakHoursAnalysisChart";
import OSAnalysisChart from "@/app/core/components/Charts/OSAnalysisChart";
import BrowserAnalysisChart from "@/app/core/components/Charts/BrowserAnalysisChart";
import DeviceAnalysisChart from "@/app/core/components/Charts/DeviceAnalysisChart";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Divider, Skeleton } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { ReportsUISearchParamsSchema } from "@/app/core/models/schemas";
import Link from "next/link";

// import DataTable from "@/app/core/components/Tables/DataTable";
// import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
// import { GridExpandMoreIcon, GridRenderCellParams } from "@mui/x-data-grid";
// import Readmore from "@/app/core/components/Readmore";
// import { queryAll } from "../_api/exports";
// import moment from "moment";
// import { useSession } from "next-auth/react";
// import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
// import { Chip, Button, LinearProgress, Tooltip } from "@mui/material";
// import { Icon } from "@iconify/react";

// Hardcoded peak hours data
const peakHoursData = [
  { hour: 0, time: "12:00 AM", sessions: 41.0, download: 10.4, upload: 1.57 },
  { hour: 1, time: "1:00 AM", sessions: 40.0, download: 3.39, upload: 0.43 },
  { hour: 2, time: "2:00 AM", sessions: 107.0, download: 9.06, upload: 1.6 },
  { hour: 3, time: "3:00 AM", sessions: 263.0, download: 32.36, upload: 5.26 },
  {
    hour: 4,
    time: "4:00 AM",
    sessions: 720.0,
    download: 103.23,
    upload: 15.03,
  },
  {
    hour: 5,
    time: "5:00 AM",
    sessions: 1594.0,
    download: 224.07,
    upload: 37.18,
  },
  {
    hour: 6,
    time: "6:00 AM",
    sessions: 2358.0,
    download: 304.11,
    upload: 56.62,
  },
  {
    hour: 7,
    time: "7:00 AM",
    sessions: 2383.0,
    download: 285.82,
    upload: 72.31,
  },
  {
    hour: 8,
    time: "8:00 AM",
    sessions: 1668.0,
    download: 196.25,
    upload: 45.43,
  },
  {
    hour: 9,
    time: "9:00 AM",
    sessions: 2094.0,
    download: 241.35,
    upload: 65.34,
  },
  {
    hour: 10,
    time: "10:00 AM",
    sessions: 2300.0,
    download: 257.72,
    upload: 74.76,
  },
  {
    hour: 11,
    time: "11:00 AM",
    sessions: 2422.0,
    download: 264.94,
    upload: 70.42,
  },
  {
    hour: 12,
    time: "12:00 PM",
    sessions: 2367.0,
    download: 238.45,
    upload: 65.06,
  },
  {
    hour: 13,
    time: "1:00 PM",
    sessions: 2242.0,
    download: 208.83,
    upload: 61.64,
  },
  {
    hour: 14,
    time: "2:00 PM",
    sessions: 1791.0,
    download: 164.85,
    upload: 47.45,
  },
  {
    hour: 15,
    time: "3:00 PM",
    sessions: 1311.0,
    download: 119.85,
    upload: 28.06,
  },
  { hour: 16, time: "4:00 PM", sessions: 632.0, download: 60.1, upload: 10.75 },
  { hour: 17, time: "5:00 PM", sessions: 329.0, download: 25.51, upload: 6.19 },
  { hour: 18, time: "6:00 PM", sessions: 184.0, download: 13.51, upload: 7.1 },
  { hour: 19, time: "7:00 PM", sessions: 125.0, download: 10.15, upload: 1.58 },
  { hour: 20, time: "8:00 PM", sessions: 76.0, download: 7.14, upload: 0.97 },
  { hour: 21, time: "9:00 PM", sessions: 44.0, download: 5.94, upload: 1.52 },
  { hour: 22, time: "10:00 PM", sessions: 29.0, download: 3.31, upload: 0.3 },
  { hour: 23, time: "11:00 PM", sessions: 30.0, download: 4.0, upload: 1.98 },
];

// Hardcoded OS data
const osData = [
  { os: "Android", sessions: 10270, percentage: 40.83 },
  { os: "iOS", sessions: 9773, percentage: 38.86 },
  { os: "Win10.0", sessions: 2937, percentage: 11.68 },
  { os: "Mac OS X", sessions: 2009, percentage: 7.99 },
  { os: "Linux", sessions: 93, percentage: 0.37 },
  { os: "Chrome OS", sessions: 49, percentage: 0.19 },
  { os: "Win8.0", sessions: 11, percentage: 0.04 },
  { os: "Unknown", sessions: 8, percentage: 0.03 },
];

// Hardcoded Browser data
const browserData = [
  { browser: "Chrome", sessions: 13237, percentage: 52.63 },
  { browser: "Safari", sessions: 11670, percentage: 46.4 },
  { browser: "Firefox", sessions: 178, percentage: 0.71 },
  { browser: "Opera", sessions: 44, percentage: 0.17 },
  { browser: "MSIE", sessions: 11, percentage: 0.04 },
  { browser: "Unknown", sessions: 8, percentage: 0.03 },
  { browser: "Edge", sessions: 2, percentage: 0.01 },
];

// Hardcoded Device data
const deviceData = [
  { device: "iPhone", sessions: 9767, percentage: 38.83 },
  { device: "Others", sessions: 9107, percentage: 36.21 },
  { device: "PC", sessions: 5065, percentage: 20.14 },
  { device: "Android SM-S928B", sessions: 252, percentage: 1.0 },
  { device: "Android SM-S918B", sessions: 205, percentage: 0.82 },
  { device: "Android SM-A715F", sessions: 151, percentage: 0.6 },
  { device: "Android SM-A057F", sessions: 150, percentage: 0.6 },
  { device: "Android", sessions: 148, percentage: 0.59 },
  { device: "Android SM-A556E", sessions: 119, percentage: 0.47 },
  { device: "Android 23124RN87G", sessions: 98, percentage: 0.39 },
  { device: "Android SM-A155F", sessions: 88, percentage: 0.35 },
];

//Fetch session data from db
// const SessionData =  getTodaySessionCount(643);
// console.log("SessionData : ",SessionData);

export default function Page() {
  const searchParams = useSearchParams();

  // Combine params and validate together
  const params = {
    vlan: searchParams.get("vlan"),
    from: searchParams.get("from"),
    to: searchParams.get("to"),
  };

  const parsed = ReportsUISearchParamsSchema.safeParse(params);

  if (!parsed.success) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full">
          <div className="flex justify-center mb-4 text-red-500">
            <Icon icon="cuida:alert-outline" width="24" height="24" />
          </div>
          <h1 className="text-2xl font-semibold text-gray-800 mb-2">
            Invalid or Missing Parameters
          </h1>
          <p className="text-gray-600 mb-6">
            Required URL parameters are missing or invalid. Please check your
            link and try again.
          </p>

          <div className="bg-gray-100 rounded-md p-4 text-left text-sm text-gray-700 mb-6">
            <ul className="list-disc list-inside space-y-1">
              {parsed.error.errors.map((err, i) => (
                <li key={i}>{err.message}</li>
              ))}
            </ul>
          </div>

          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  const { vlan, from, to } = parsed.data;

  // Simple Test data -start
  const [totalSessions, setTotalSessions] = useState();
  const [pageState, setPageState] = useState({
    settings: {
      fullScreen: false,
      isLoading: false,
    },
  });

  useEffect(() => {
    const testSessionData = async () => {
      console.log("Testing session data...");
      const response = await fetch("./api/reports/utilReport");
      const result = await response.json();
      const total_sessions = result.data?.[0]?.total_sessions;
      setTotalSessions(total_sessions);
    };

    testSessionData();
  }, []);

  // Simple Test data - end
  return (
    <>
      <DefaultLayout hide={pageState.settings.fullScreen}>
        <div className="px-2">
          {!pageState.settings.fullScreen && <Breadcrumb />}
          <div className="flex flex-row items-center justify-between pb-3 ">
            <div>
              <h1 className="text-title-lg font-bold"> Utilization Report </h1>
            </div>
            <div>
              <LoadingButton
                variant="text"
                size="small"
                loading={pageState.settings.isLoading}
                startIcon={
                  pageState.settings.fullScreen ? (
                    <Icon icon="mdi-light:fullscreen-exit" />
                  ) : (
                    <Icon icon="qlementine-icons:fullscreen-16" />
                  )
                }
                onClick={() => {
                  setPageState((prev) => ({
                    ...prev,
                    settings: {
                      ...prev.settings,
                      fullScreen: !prev.settings.fullScreen,
                    },
                  }));
                }}
              >
                {pageState.settings.fullScreen ? "Exit" : "Full Screen"}
              </LoadingButton>
              <LoadingButton
                variant="text"
                color="success"
                size="small"
                loading={pageState.settings.isLoading}
                startIcon={<Icon icon="basil:add-solid" />}
                onClick={() => {
                  window.print();
                }}
              >
                Download PDF
              </LoadingButton>
            </div>
          </div>
        </div>

        {/* Report Section */}
        {!pageState.settings.isLoading && (
          <div className="px-2  border-stroke bg-white dark:border-strokedark dark:bg-boxdark">
            <div className="flex flex-row items-center justify-between pb-3 mt-3">
              <h3 className="text-title-lg font-bold"> Overview </h3>
            </div>

            {/* Vlan/Site/Plan Info Section */}
            <div className="mb-6">
              <p>
                <strong>Reporting Period:</strong> September 08 to 11
              </p>
              <p>
                <strong>Session Duration:</strong> 1 Hour
              </p>
              <p>
                <strong>Speed Per User:</strong> 10 Mbps Download / 10 Mbps
                Upload
              </p>
            </div>

            {/* Overview Sessions Section */}
            <div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-5 mb-6">
                <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                  <p className="text-lg">Total Session</p>
                  <div className="text-2xl font-bold">{totalSessions}</div>
                </div>
                <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                  <p className="text-lg">Total Download</p>
                  <div className="text-2xl font-bold">2.794 TB</div>
                </div>
                <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                  <p className="text-lg">Total Upload</p>
                  <div className="text-2xl font-bold">678 GB</div>
                </div>
              </div>

              {/* Second Data Cards Section */}
              <div className="grid rid-cols-2 sm:grid-cols-3  md:grid-cols-3 gap-5 mb-8">
                <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                  <p className="text-lg">11 Sept Session</p>
                  <div className="text-2xl font-bold">6,145</div>
                </div>
                <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                  <p className="text-lg">11 Sept Download</p>
                  <div className="text-2xl font-bold">664.12 GB</div>
                </div>
                <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                  <p className="text-lg">11 Sept Upload</p>
                  <div className="text-2xl font-bold">150.72 GB</div>
                </div>
              </div>
            </div>

            {/* DataConsumptionChart */}
            <div className="space-y-8 mb-5">
              <DataConsumptionChart />
            </div>

            {/* <PeakHoursChart /> */}
            <div className="space-y-8 mb-5">
              <PeakHoursChart />
            </div>

            <SessionByDayChart chartOnly={false} />

            <Divider />

            {/* NewVsReturning ChartChart /> */}
            <div className="my-2">
              <NewReturnChart />
            </div>

            <Divider />

            <div id="peak-hours-section">
              {/* Header Section */}
              <div className="flex flex-row items-center justify-between pb-3 mt-5">
                <h3 className="text-title-lg font-bold">Peak Hours Analysis</h3>
              </div>

              {/* Peak Hours Analysis Description */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700 mb-2">
                  The report analyzes session counts from April 01 to September
                  22, showing how sessions are distributed across each hour of
                  the day and their share of the total.
                </p>
              </div>

              {/* Peak Hours Analysis Chart Section */}
              <div className="space-y-8 mb-5">
                <PeakHoursAnalysisChart />
              </div>

              {/* Peak Hours Analysis Table Section */}
              <div className="bg-white border border-gray-200 rounded-lg mb-5">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Hour
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Time
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Total Sessions
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Download (GB)
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Upload (GB)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {peakHoursData.map((row, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="px-4 py-3 text-sm">{row.hour}</td>
                        <td className="px-4 py-3 text-sm">{row.time}</td>
                        <td className="px-4 py-3 text-sm">{row.sessions}</td>
                        <td className="px-4 py-3 text-sm">{row.download}</td>
                        <td className="px-4 py-3 text-sm">{row.upload}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div id="session-share-section">
              {/* Header Section */}
              <div className="flex flex-row items-center justify-between pb-3 mt-5">
                <h3 className="text-title-lg font-bold">
                  Session Share by Devices, OS and Browser
                </h3>
              </div>
              <div id="os-section">
                {/* OS Table Section */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold mb-4">OS</h4>
                  <div className="bg-white border border-gray-200 rounded-lg">
                    <table className="min-w-full">
                      <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                            OS
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                            Sessions
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                            %
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {osData.map((row, index) => (
                          <tr key={index} className="border-b border-gray-100">
                            <td className="px-4 py-3 text-sm">{row.os}</td>
                            <td className="px-4 py-3 text-sm">
                              {row.sessions}
                            </td>
                            <td className="px-4 py-3 text-sm">
                              {row.percentage}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {/* OS Analysis Chart Section */}
                <div className="space-y-8 mb-5">
                  <OSAnalysisChart />
                </div>
              </div>

              <div id="browser-section">
                {/* Browser Table Section */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold mb-4">Browser</h4>
                  <div className="bg-white border border-gray-200 rounded-lg">
                    <table className="min-w-full">
                      <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                            Browser
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                            Session Count
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                            Session Share %
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {browserData.map((row, index) => (
                          <tr key={index} className="border-b border-gray-100">
                            <td className="px-4 py-3 text-sm">{row.browser}</td>
                            <td className="px-4 py-3 text-sm">
                              {row.sessions}
                            </td>
                            <td className="px-4 py-3 text-sm">
                              {row.percentage}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {/* Browser Analysis Chart Section */}
                <div className="space-y-8 mb-5">
                  <BrowserAnalysisChart />
                </div>
              </div>

              <div id="devices-section">
                {/* Devices Table Section */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold mb-4">Devices</h4>
                  <p className="text-sm text-gray-700 mb-2">
                    The total number of connected devices exceeds 2,000, which
                    cannot be fully displayed in the report. Therefore, only the
                    top 20 devices are shown individually, while the rest are
                    grouped under 'Others'.
                  </p>
                  <div className="bg-white border border-gray-200 rounded-lg">
                    <table className="min-w-full">
                      <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                            Device
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                            Session Count
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                            Session Share %
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {deviceData.map((row, index) => (
                          <tr key={index} className="border-b border-gray-100">
                            <td className="px-4 py-3 text-sm">{row.device}</td>
                            <td className="px-4 py-3 text-sm">
                              {row.sessions}
                            </td>
                            <td className="px-4 py-3 text-sm">
                              {row.percentage}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {/* Devices Analysis Chart Section */}
                <div className="space-y-8 mb-5">
                  <DeviceAnalysisChart />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Report Section */}
        {pageState.settings.isLoading && (
          <div className="px-2  border-stroke bg-white dark:border-strokedark dark:bg-boxdark">
            <Skeleton />
            <Skeleton height={50} />
            <Skeleton height={100} />
            <Skeleton />
            <Skeleton height={150} />
          </div>
        )}
      </DefaultLayout>
    </>
  );
}
