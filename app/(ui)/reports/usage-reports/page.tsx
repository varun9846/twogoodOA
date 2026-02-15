"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Divider, Skeleton } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { ReportsUISearchParamsSchema } from "@/app/core/models/schemas";
import Link from "next/link";
import TotalSessionCards from "./components/TotalSessionCards";
import LoggedInUsers from "./components/LoggedInUsers";
import { findById } from "../../_api/vlanGroup";

// import DataConsumptionChart from "@/app/core/components/Charts/DataConsumptionChart";
// import PeakHoursChart from "@/app/core/components/Charts/PeakHoursChart";
// import SessionByDayChart from "@/app/core/components/Charts/SessionByDayChart";
// import NewReturnChart from "@/app/core/components/Charts/NewReturnChart";
// import PeakHoursAnalysisChart from "@/app/core/components/Charts/PeakHoursAnalysisChart";
// import OSAnalysisChart from "@/app/core/components/Charts/OSAnalysisChart";
// import BrowserAnalysisChart from "@/app/core/components/Charts/BrowserAnalysisChart";
// import DeviceAnalysisChart from "@/app/core/components/Charts/DeviceAnalysisChart";

import dynamic from "next/dynamic";
const DataConsumptionChart = dynamic(
  () => import("@/app/core/components/Charts/DataConsumptionChart"),
  {
    ssr: false
  }
);
const PeakHoursChart = dynamic(
  () => import("@/app/core/components/Charts/PeakHoursChart"),
  {
    ssr: false
  }
);
const SessionByDayChart = dynamic(
  () => import("@/app/core/components/Charts/SessionByDayChart"),
  {
    ssr: false
  }
);
const NewReturnChart = dynamic(
  () => import("@/app/core/components/Charts/NewReturnChart"),
  {
    ssr: false
  }
);
const PeakHoursAnalysisChart = dynamic(
  () => import("@/app/core/components/Charts/PeakHoursAnalysisChart"),
  {
    ssr: false
  }
);
const OSAnalysisChart = dynamic(
  () => import("@/app/core/components/Charts/OSAnalysisChart"),
  {
    ssr: false
  }
);
const BrowserAnalysisChart = dynamic(
  () => import("@/app/core/components/Charts/BrowserAnalysisChart"),
  {
    ssr: false
  }
);
const DeviceAnalysisChart = dynamic(
  () => import("@/app/core/components/Charts/DeviceAnalysisChart"),
  {
    ssr: false
  }
);

function Report({ vlan, vlanGroup, from, to }) {
  const [pageState, setPageState] = useState({
    settings: {
      fullScreen: false,
      isLoading: false
    }
  });

  return (
    <>
      <DefaultLayout hide={pageState.settings.fullScreen}>
        <div className="px-2">
          {!pageState.settings.fullScreen && <Breadcrumb />}
          <div className="flex flex-row items-center justify-between pb-3 ">
            <div className="flex flex-row justify-center items-center gap-4">
              <Icon icon="mdi:file-report-outline" width={25} />
              <h1 className="text-title-lg font-bold"> Usage Reports</h1>
            </div>
            <div className="print:hidden">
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
                      fullScreen: !prev.settings.fullScreen
                    }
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
          <div className="mx-2 px-1 dark:border-strokedark dark:bg-boxdark">
            <div className="flex flex-row items-center justify-between pb-3 mt-3">
              <h3 className="text-title-lg font-bold"> Overview </h3>
            </div>

            {/* Overview Sessions Section */}
            <TotalSessionCards
              vlan={vlan}
              vlanGroup={vlanGroup}
              from={from}
              to={to}
            />

            {/* DataConsumptionChart */}
            <div className="space-y-8 mb-5">
              <DataConsumptionChart
                vlan={vlan}
                vlanGroup={vlanGroup}
                from={from}
                to={to}
              />
            </div>

            {/* PeakHoursChart */}
            <div className="space-y-8 mb-5">
              <PeakHoursChart
                vlan={vlan}
                vlanGroup={vlanGroup}
                from={from}
                to={to}
              />
            </div>
            <Divider />

            {/* SessionByDayChart*/}
            <SessionByDayChart
              vlan={vlan}
              from={from}
              to={to}
              vlanGroup={(vlanGroup && vlanGroup.id) || null}
              chartOnly={false}
              title={"Session Report by Day"}
            />

            <Divider />

            {/* NewVsReturning ChartChart /> */}
            <NewReturnChart
              vlan={vlan}
              vlanGroup={vlanGroup}
              from={from}
              to={to}
              title={"New vs Return Users Analysis"}
            />

            <Divider />

            <PeakHoursAnalysisChart
              vlan={vlan}
              vlanGroup={vlanGroup}
              from={from}
              to={to}
              chartOnly={false}
              title={"Peak Hours Analysis"}
            />

            <Divider />

            <div id="session-share-section">
              {/* Header Section */}
              <div className="flex flex-row items-center justify-between pb-3 mt-5">
                <h3 className="text-title-lg font-bold">
                  Session Share by Devices, OS and Browser
                </h3>
              </div>
              {/* OS Analysis Section */}
              <div className="space-y-8 mb-5">
                <OSAnalysisChart
                  vlan={vlan}
                  vlanGroup={vlanGroup}
                  from={from}
                  to={to}
                  chartOnly={false}
                />
              </div>

              {/* Browser Analysis Section */}
              <div className="space-y-8 mb-5">
                <BrowserAnalysisChart
                  vlan={vlan}
                  vlanGroup={vlanGroup}
                  from={from}
                  to={to}
                  chartOnly={false}
                />
              </div>

              {/* Devices Analysis Section */}
              <div className="space-y-8 mb-5">
                <DeviceAnalysisChart
                  vlan={vlan}
                  from={from}
                  vlanGroup={vlanGroup}
                  to={to}
                  chartOnly={false}
                />
              </div>
            </div>

            <Divider />
            {/* LoggedIn Users Section */}
            <LoggedInUsers
              vlan={vlan}
              vlanGroup={vlanGroup}
              from={from}
              to={to}
              title={"Logged-in Users"}
            />
          </div>
        )}

        {/* Report Section */}
        {pageState.settings.isLoading && (
          <div className="px-2 dark:border-strokedark dark:bg-boxdark">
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

export default function Page() {
  const searchParams = useSearchParams();

  const params = {
    vlan: searchParams.get("vlan"),
    vlanGroup: searchParams.get("vlanGroup"),
    from: searchParams.get("from"),
    to: searchParams.get("to")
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

  const { vlan, vlanGroup, from, to } = parsed.data;

  const [vlanGroupState, setVlanGroupState] = useState(null);

  useEffect(() => {
    if (vlanGroup) {
      fetchVlanGroupData(vlanGroup);
    }
  }, [vlanGroup]);

  const fetchVlanGroupData = async (vlanGroup) => {
    const data = await findById({ id: vlanGroup });
    if (data.list) {
      const group = data.list;
      setVlanGroupState(group);
    } else {
      setVlanGroupState(null); // Set to null if no data
    }
  };

  return (
    <>
      {(vlan || vlanGroupState) && (
        <Report vlan={vlan} vlanGroup={vlanGroupState} from={from} to={to} />
      )}
      {(!vlan || !vlanGroupState) && (
        <>
          <h2> Report Loading </h2>
        </>
      )}
    </>
  );
}
