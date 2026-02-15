// import { notFound } from "next/navigation";

// export default function Page() {
//   notFound();
// }
"use client";
import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import { ReportsUISearchParamsSchema } from "@/app/core/models/schemas";
import Link from "next/link";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";

import dynamic from "next/dynamic";
// import BrowserAnalysisChart from "";

const BrowserAnalysisChart = dynamic(
  () => import("@/app/core/components/Charts/BrowserAnalysisChart"),
  {
    ssr: false
  }
);

export default function Page() {
  const searchParams = useSearchParams();
  const params = {
    vlan: searchParams.get("vlan"),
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

  const { vlan, from, to } = parsed.data;

  const [pageState, setPageState] = useState({
    settings: {
      fullScreen: false,
      isLoading: false
    }
  });

  return (
    <DefaultLayout hide={pageState.settings.fullScreen}>
      <div className="px-2">
        {!pageState.settings.fullScreen && <Breadcrumb />}
        <div className="flex flex-row items-center justify-between pb-3">
          <div className="flex flex-row justify-center items-center gap-4">
            <Icon icon="mdi:web" width={25} />
            <h1 className="text-title-lg font-bold"> Browser Analysis</h1>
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

      {/* Browser Analysis */}
      <div className="mx-2 px-1 dark:border-strokedark dark:bg-boxdark">
        <div className="space-y-8 mb-5">
          <BrowserAnalysisChart
            vlan={vlan}
            from={from}
            to={to}
            chartOnly={false}
          />
        </div>
      </div>
    </DefaultLayout>
  );
}
