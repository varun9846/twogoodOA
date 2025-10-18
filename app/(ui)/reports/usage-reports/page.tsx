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
import TotalSessionCards from "./components/TotalSessionCards";
import { vlansQueryAll } from "../../_api/vlans";
import moment from "moment";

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

  // Add state for VLAN details
  // const [vlanDetails, setVlanDetails] = useState({
  //   vlanName: "",
  //   siteName: "",
  //   planName: "",
  //   duration: "",
  //   downloadSpeed: "",
  //   uploadSpeed: "",
  // });

  // Fetch VLAN data
  // useEffect(() => {
  //   const fetchVlanData = async () => {
  //     if (!vlan) return;

  //     const data = await vlansQueryAll({
  //       keyword: vlan,
  //       page: 0,
  //       pageSize: 1,
  //       includeSites: true,
  //       includePlans: true,
  //     });

  //     if (data?.list?.[0]) {
  //       const vlanData = data.list[0];

  //       // Extract plan details
  //       let planName = "-";
  //       let duration = "-";
  //       let downloadSpeed = "-";
  //       let uploadSpeed = "-";

  //       if (vlanData.plans?.[0]) {
  //         const plan = vlanData.plans[0];
  //         const planDesc = JSON.parse(plan.description || "{}");

  //         planName = plan.planName || "-";
  //         // Convert minutes to hours/days
  //         const minutes = parseInt(planDesc.duration_mins) || 0;
  //         duration = convertMinutesToReadable(minutes);
  //         downloadSpeed =
  //           planDesc.dl_bandwidth && planDesc.dl_bandwidth !== "0"
  //             ? `${planDesc.dl_bandwidth} ${(
  //                 planDesc.dl_bandwidth_unit || "mbps"
  //               ).replace("mbps", "Mbps")}`
  //             : "Unlimited";

  //         uploadSpeed =
  //           planDesc.up_bandwidth && planDesc.up_bandwidth !== "0"
  //             ? `${planDesc.up_bandwidth} ${(
  //                 planDesc.up_bandwidth_unit || "mbps"
  //               ).replace("mbps", "Mbps")}`
  //             : "Unlimited";
  //       }

  //       setVlanDetails({
  //         vlanName: vlanData.vlanName || "-",
  //         siteName: vlanData.ownerName || "-",
  //         planName: planName,
  //         duration: duration,
  //         downloadSpeed: downloadSpeed,
  //         uploadSpeed: uploadSpeed,
  //       });
  //     }
  //   };

  //   fetchVlanData();
  // }, [vlan]);

  // const convertMinutesToReadable = (minutes) => {
  //   if (!minutes || minutes === 0) return "Unlimited";

  //   if (minutes < 60) {
  //     return `${minutes} minutes`;
  //   }

  //   const hours = minutes / 60;

  //   if (hours < 24) {
  //     return `${Math.round(hours)} hours`;
  //   }

  //   const days = hours / 24;

  //   if (days < 365) {
  //     return `${Math.round(days)} days`;
  //   }

  //   const years = days / 365;
  //   return `${years.toFixed(1)} years`;
  // };

  const [pageState, setPageState] = useState({
    settings: {
      fullScreen: false,
      isLoading: false,
    },
  });

  return (
    <>
      <DefaultLayout hide={pageState.settings.fullScreen}>
        <div className="px-2">
          {!pageState.settings.fullScreen && <Breadcrumb />}
          <div className="flex flex-row items-center justify-between pb-3 ">
            <div>
              <h1 className="text-title-lg font-bold"> Usage Reports</h1>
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

            {/* Info Section */}
            {/* <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
              <div>
                <p>
                  <strong>Vlan:</strong> {vlan}
                </p>
                <p>
                  <strong>Vlan Name:</strong> {vlanDetails.vlanName}
                </p>
                <p>
                  <strong>Site:</strong> {vlanDetails.siteName}
                </p>
              </div>
              <div className="md:text-right">
                <p>
                  <strong>Reporting Period:</strong>{" "}
                  {moment(from).format("MMM DD")} to{" "}
                  {moment(to).format("MMM DD")}
                </p>
                <p>
                  <strong>Session Duration:</strong> {vlanDetails.duration}
                </p>
                <p>
                  <strong>Speed Per User:</strong> {vlanDetails.downloadSpeed}{" "}
                  Download / {vlanDetails.uploadSpeed} Upload
                </p>
              </div>
            </div> */}

            {/* Overview Sessions Section */}
            <TotalSessionCards vlan={vlan} from={from} to={to} />

            {/* DataConsumptionChart */}
            <div className="space-y-8 mb-5">
              <DataConsumptionChart vlan={vlan} from={from} to={to} />
            </div>

            {/* PeakHoursChart */}
            <div className="space-y-8 mb-5">
              <PeakHoursChart vlan={vlan} from={from} to={to} />
            </div>
            <Divider />

            {/* SessionByDayChart*/}
            <SessionByDayChart
              vlan={vlan}
              from={from}
              to={to}
              chartOnly={false}
              title={"Session Report by Day"}
            />

            <Divider />

            {/* NewVsReturning ChartChart /> */}
            <div className="my-2">
              <NewReturnChart vlan={vlan} from={from} to={to} />
            </div>

            <Divider />

            <PeakHoursAnalysisChart
              vlan={vlan}
              from={from}
              to={to}
              chartOnly={false}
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
                  from={from}
                  to={to}
                  chartOnly={false}
                />
              </div>

              {/* Browser Analysis Section */}
              <div className="space-y-8 mb-5">
                <BrowserAnalysisChart
                  vlan={vlan}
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
                  to={to}
                  chartOnly={false}
                />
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
