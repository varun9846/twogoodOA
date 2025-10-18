"use client";
import React, { useEffect, useState } from "react";
import { totalSessionForCardsByrangeAndVlan } from "@/app/(ui)/_api/reports";
import moment from "moment";
import "moment-duration-format";
import { findByVlan } from "@/app/(ui)/_api/vlans";
import prettyBytes from "pretty-bytes";

export default function Page({ vlan, from, to }) {
  const [pageState, setPageState] = useState({
    settings: {
      isLoading: false,
    },
    data: null,
  });
  const [vlanFetchData, setVlanFetchData] = useState(null);
  // Add state for VLAN details
  const [vlanDetails, setVlanDetails] = useState({
    vlanName: "",
    siteName: "",
    planName: "",
    duration: "",
    downloadSpeed: "",
    uploadSpeed: "",
    speedPerUser: "",
  });

  useEffect(() => {
    loadData();
    fetchVlanData();
  }, [vlan, from, to]);

  const fetchVlanData = async () => {
    if (!vlan) return;
    const data = await findByVlan({ vlanId: vlan });
    if (data?.list && Object.keys(data.list).length > 0) {
      const vlanData = data.list;
      setVlanFetchData(data.list);

      // Extract plan details
      let planName = "-";
      let duration = "-";
      let downloadSpeed = "-";
      let uploadSpeed = "-";
      let speedPerUser = "-";

      if (vlanData.plans?.[0]) {
        const plan = vlanData.plans[0];
        const planDesc = JSON.parse(plan.description || "{}");

        planName = plan.planName || "-";
        // Convert minutes to hours/days
        const minutes = parseInt(planDesc.duration_mins) || 0;
        duration = convertMinutesToReadable(minutes);
        downloadSpeed =
          planDesc.dl_bandwidth && planDesc.dl_bandwidth !== "0"
            ? `${planDesc.dl_bandwidth} ${(
                planDesc.dl_bandwidth_unit || "mbps"
              ).replace("mbps", "Mbps")}`
            : "Unlimited";

        uploadSpeed =
          planDesc.up_bandwidth && planDesc.up_bandwidth !== "0"
            ? `${planDesc.up_bandwidth} ${(
                planDesc.up_bandwidth_unit || "mbps"
              ).replace("mbps", "Mbps")}`
            : "Unlimited";
        speedPerUser = `${downloadSpeed} Download / ${uploadSpeed} Upload`;
      }

      setVlanDetails({
        vlanName: vlanData.vlanName || "-",
        siteName: vlanData.ownerName || "-",
        planName: planName,
        duration: duration,
        downloadSpeed: downloadSpeed,
        uploadSpeed: uploadSpeed,
        speedPerUser: speedPerUser,
      });
    } else {
      setVlanFetchData(null); // Set to null if no data
    }
  };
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

  const convertMinutesToReadable = (minutes) => {
    if (!minutes || minutes === 0) return "Unlimited";

    return (moment.duration(minutes, "minutes") as any).format(
      "y [yrs], d [days], h [hrs], m [mins]",
      {
        trim: "both",
      }
    );
  };

  return (
    <>
      {/* Overview Sessions Section */}
      {!pageState.settings.isLoading && vlanFetchData && (
        <div>
          {/* Info Section */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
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
                {moment(from).format("MMM DD")} to {moment(to).format("MMM DD")}
              </p>
              <p>
                <strong>Session Duration:</strong> {vlanDetails.duration}
              </p>
              <p>
                <strong>Speed Per User:</strong> {vlanDetails.speedPerUser}
              </p>
            </div>
          </div>
          {pageState.data && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                  <p className="text-lg">Total Session</p>
                  <div className="text-2xl font-bold">
                    {pageState.data?.totalSessionData?.total_sessions
                      ? Number(
                          pageState.data.totalSessionData.total_sessions
                        ).toLocaleString()
                      : "-"}
                  </div>
                </div>
                <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                  <p className="text-lg">Total Download</p>
                  <div className="text-2xl font-bold">
                    {pageState.data?.totalSessionData?.total_download_gb != null
                      ? prettyBytes(
                          pageState.data.totalSessionData.total_download_gb *
                            1e9
                        )
                      : "-"}
                  </div>
                </div>
                <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                  <p className="text-lg">Total Upload</p>
                  <div className="text-2xl font-bold">
                    {pageState.data?.totalSessionData?.total_upload_gb != null
                      ? prettyBytes(
                          pageState.data.totalSessionData.total_upload_gb * 1e9
                        )
                      : "-"}
                  </div>
                </div>
              </div>

              {pageState.data?.lastDaySessionsData && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                  <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                    <p className="text-lg">
                      {pageState.data?.lastDaySessionsData?.date || "- "}{" "}
                      Session
                    </p>
                    <div className="text-2xl font-bold">
                      {pageState.data?.lastDaySessionsData?.total_sessions
                        ? Number(
                            pageState.data.lastDaySessionsData.total_sessions
                          ).toLocaleString()
                        : "-"}
                    </div>
                  </div>
                  <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                    <p className="text-lg">
                      {pageState.data?.lastDaySessionsData?.date || "- "}{" "}
                      Download
                    </p>
                    <div className="text-2xl font-bold">
                      {pageState.data?.lastDaySessionsData?.total_download_gb !=
                      null
                        ? prettyBytes(
                            pageState.data.lastDaySessionsData
                              .total_download_gb * 1e9
                          )
                        : "-"}
                    </div>
                  </div>
                  <div className="border-2 border-gray-300 p-5 text-center rounded-lg">
                    <p className="text-lg">
                      {pageState.data?.lastDaySessionsData?.date || "- "} Upload
                    </p>
                    <div className="text-2xl font-bold">
                      {pageState.data?.lastDaySessionsData?.total_upload_gb !=
                      null
                        ? prettyBytes(
                            pageState.data.lastDaySessionsData.total_upload_gb *
                              1e9
                          )
                        : "-"}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
      {pageState.settings.isLoading && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">Loading Data...</div>
        </div>
      )}

      {!pageState.settings.isLoading && !vlanFetchData && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No Data Available...</div>
        </div>
      )}
    </>
  );
}
