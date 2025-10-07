"use client";
import React, { useEffect, useState } from "react";
import { totalSessionForCardsByrangeAndVlan } from "@/app/(ui)/_api/reports";
import moment from "moment";
import { Skeleton } from "@mui/material";

export default function Page({ vlan, from, to }) {
  const [pageState, setPageState] = useState({
    settings: {
      isLoading: false,
    },
    data: null,
  });

  useEffect(() => {
    loadData();
  }, [vlan, from, to]);

  const loadData = async () => {
    setPageState((old) => ({
      ...old,
      settings: {
        ...old.settings,
        isLoading: true,
      },
    }));
    let data = await totalSessionForCardsByrangeAndVlan({
      vlan,
      from,
      to,
    });

    if (data) {
      if (data?.lastDaySessionsData && data?.lastDaySessionsData?.date) {
        data.lastDaySessionsData.date = moment(
          data?.lastDaySessionsData?.date
        ).format("DD MMM");
      }

      setPageState((old) => ({
        ...old,
        settings: {
          ...old.settings,
          isLoading: false,
        },
        data,
      }));
    } else {
      setPageState((old) => ({
        ...old,
        settings: {
          ...old.settings,
          isLoading: false,
        },
        data: null,
      }));
    }
  };

  // Simple Test data - end
  return (
    <>
      {/* Overview Sessions Section */}
      {!pageState.settings.isLoading && pageState.data && (
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-5 mb-6">
            <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
              <p className="text-lg">Total Session</p>
              <div className="text-2xl font-bold">
                {pageState.data?.totalSessionData?.total_sessions || "-"}
              </div>
            </div>
            <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
              <p className="text-lg">Total Download</p>
              <div className="text-2xl font-bold">
                {pageState.data?.totalSessionData?.total_download_kb || "-"}
              </div>
            </div>
            <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
              <p className="text-lg">Total Upload</p>
              <div className="text-2xl font-bold">
                {pageState.data?.totalSessionData?.total_upload_kb || "-"}
              </div>
            </div>
          </div>

          {pageState.data?.lastDaySessionsData && (
            <div className="grid rid-cols-2 sm:grid-cols-3  md:grid-cols-3 gap-5 mb-8">
              <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                <p className="text-lg">
                  {pageState.data?.lastDaySessionsData?.date || "- "}
                  Session
                </p>
                <div className="text-2xl font-bold">
                  {pageState.data?.lastDaySessionsData?.total_sessions || "-"}
                </div>
              </div>
              <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                <p className="text-lg">
                  {pageState.data?.lastDaySessionsData?.date || "- "}
                  Download
                </p>
                <div className="text-2xl font-bold">
                  {pageState.data?.lastDaySessionsData?.total_download_kb ||
                    "-"}
                </div>
              </div>
              <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                <p className="text-lg">
                  {pageState.data?.lastDaySessionsData?.date || "- "}
                  Upload
                </p>
                <div className="text-2xl font-bold">
                  {pageState.data?.lastDaySessionsData?.total_upload_kb || "-"}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {pageState.settings.isLoading ||
        (!pageState.data && <Skeleton height={200} />)}
    </>
  );
}
