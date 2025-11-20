"use client";
import React, { useEffect, useState } from "react";
import { totalSessionForCardsByrangeAndVlan } from "@/app/(ui)/_api/reports";
import moment from "moment";
import "moment-duration-format";
import { findByVlan } from "@/app/(ui)/_api/vlans";
import { findById } from "@/app/(ui)/_api/vlanGroup";
import prettyBytes from "pretty-bytes";

export default function Page({ vlan, vlanGroup, from, to }) {
  const [pageState, setPageState] = useState({
    settings: {
      isLoading: false
    },
    data: null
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
    speedPerUser: ""
  });

  const [vlanGroupState, setVlanGroupState] = useState(null);

  useEffect(() => {
    if (vlan) {
      loadData([vlan]);
      fetchVlanData();
    }
    console.log(vlanGroup);
    if (vlanGroup) {
      (async () => {
        let vlans = await fetchVlanGroupData();
        vlans = vlans.map((v) => v.vlan);
        loadData(vlans);
      })();
    }
  }, [vlan, vlanGroup, from, to]);

  const fetchVlanData = async () => {
    if (!vlan) return;
    const data = await findByVlan({ vlanId: vlan });
    if (data.list) {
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
        speedPerUser: speedPerUser
      });
    } else {
      setVlanFetchData(null); // Set to null if no data
    }
  };

  const fetchVlanGroupData = async () => {
    const data = await findById({ id: vlanGroup });
    if (data.list) {
      const group = data.list;
      setVlanGroupState(data.list);

      console.log(group);
      return group.vlans;
    } else {
      setVlanGroupState(null); // Set to null if no data
    }
  };

  const loadData = async (vlanList) => {
    setPageState((old) => ({
      ...old,
      settings: {
        ...old.settings,
        isLoading: true
      }
    }));

    let data = await totalSessionForCardsByrangeAndVlan({
      vlanList,
      from,
      to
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
          isLoading: false
        },
        data
      }));
    } else {
      setPageState((old) => ({
        ...old,
        settings: {
          ...old.settings,
          isLoading: false
        },
        data: null
      }));
    }
  };

  const convertMinutesToReadable = (minutes) => {
    if (!minutes || minutes === 0) return "Unlimited";

    return (moment.duration(minutes, "minutes") as any).format(
      "y [yrs], d [days], h [hrs], m [mins]",
      {
        trim: "both"
      }
    );
  };

  return (
    <>
      {/* Overview Sessions Section */}
      {!pageState.settings.isLoading && (
        <div>
          {/* Info Section */}
          {vlan && (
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
                  {moment(from).format("MMM DD")} to{" "}
                  {moment(to).format("MMM DD")}
                </p>
                <p>
                  <strong>Session Duration:</strong> {vlanDetails.duration}
                </p>
                <p>
                  <strong>Speed Per User:</strong> {vlanDetails.speedPerUser}
                </p>
              </div>
            </div>
          )}
          {vlanGroupState && (
            <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
              <div>
                <p>
                  <strong>Vlan Group:</strong> {vlanGroupState.name}
                </p>
                <p>
                  <strong>Client Details:</strong>{" "}
                  {vlanGroupState.clientDetails}
                </p>
                <p>
                  <strong>Vlan count:</strong>{" "}
                  {vlanGroupState?.vlans?.length || "0"}
                </p>
              </div>
              <div className="md:text-right">
                <p>
                  <strong>Reporting Period:</strong>{" "}
                  {moment(from).format("MMM DD")} to{" "}
                  {moment(to).format("MMM DD")}
                </p>
              </div>
            </div>
          )}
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

      {!pageState.settings.isLoading && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No Overview Data...</div>
        </div>
      )}
    </>
  );
}
