"use client";
import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { sessionByDay } from "@/app/(ui)/_api/reports";
import moment from "moment";
import prettyBytes from "pretty-bytes";

interface SessionData {
  day_label: string[];
  download_gb: string[];
  upload_gb: string[];
  sessions: string[];
}

const SessionByDayChart: React.FC<{ data: SessionData | null }> = ({
  data
}) => {
  if (!data) return null;

  const series = [
    {
      name: "Sessions",
      data: data.sessions.map((s) => Number(s))
    }
  ];

  const options: ApexOptions = {
    chart: {
      type: "area" as const,
      height: 350,
      toolbar: { show: false },
      zoom: {
        enabled: false
      }
    },
    stroke: {
      curve: "smooth" as const,
      width: 2,
      colors: ["#FB7185"]
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 0,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: "#FB7185",
            opacity: 0.4
          },
          {
            offset: 100,
            color: "#FECACA",
            opacity: 0.1
          }
        ]
      }
    },
    markers: {
      size: 5,
      colors: ["#FB7185"],
      strokeColors: "#fff",
      strokeWidth: 2,
      hover: {
        size: 7
      }
    },
    dataLabels: {
      enabled: false
    },
    xaxis: {
      categories: data.day_label,
      title: { text: "Date" }
    },
    yaxis: {
      title: { text: "Sessions" }
    },
    colors: ["#FB7185"],
    tooltip: {
      enabled: true
    },
    title: {
      text: "Session By Day",
      align: "center" as const,
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94"
      }
    },
    grid: {
      borderColor: "#f1f1f1"
    }
  };

  return (
    <div className="border border-gray-300 p-5 rounded-lg">
      <ReactApexChart
        options={options}
        series={series}
        type="area"
        height={350}
      />
    </div>
  );
};

type Props = {
  chartOnly?: boolean;
  reportByEachVlan?: boolean | false;
  vlan: string;
  vlanGroup?: string | null;
  from: string;
  to: string;
  title?: string | null;
};

const SessionByDayReport = ({
  chartOnly,
  vlan,
  vlanGroup = null,
  from,
  to,
  title = null,
  reportByEachVlan = false
}: Props) => {
  const [sessionData, setSessionData] = useState<any>(null); // can be array or single object
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessionData = async () => {
      try {
        setLoading(true);

        const data = await sessionByDay(
          {
            vlanList: vlan ? [vlan] : [],
            vlanGroup,
            from,
            to
          },
          reportByEachVlan
        );

        if (!data) {
          setSessionData(null);
          return;
        }

        // Normalize array response
        if (Array.isArray(data) && data.length === 0) {
          setSessionData(null);
        } else {
          setSessionData(data);
        }
      } catch (error) {
        console.error("Error fetching session data:", error);
        setSessionData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSessionData();
  }, [vlan, vlanGroup, from, to, reportByEachVlan]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-32">
        <div className="text-red-500">Loading Data...</div>
      </div>
    );
  }

  if (!sessionData) {
    return (
      <div className="flex justify-center items-center h-32">
        <div className="text-red-500">No Session Data...</div>
      </div>
    );
  }

  // Ensure array for uniform rendering
  const dataArray = Array.isArray(sessionData) ? sessionData : [sessionData];

  return (
    <div id="session-report-section">
      {dataArray.map((item, idx) => {
        const chartData = item.chartData;
        const tableData = item.tableData;

        // calculate totals
        const totalCount = tableData
          ? {
            sessions: tableData.reduce(
              (sum, row) => sum + Number(row.sessions),
              0
            ),
            download: tableData.reduce(
              (sum, row) => sum + Number(row.download_gb),
              0
            ),
            upload: tableData.reduce(
              (sum, row) => sum + Number(row.upload_gb),
              0
            ),
            total_total: tableData.reduce(
              (sum, row) => sum + Number(row.total_gb),
              0
            ),
            cumulative_total: tableData.reduce(
              (sum, row) => sum + Number(row.cumulative_total_gb),
              0
            ),
            total_rows: tableData.length
          }
          : { sessions: 0, download: 0, upload: 0, total_total: 0, cumulative_total: 0, total_rows: 0 };

        return (
          <div key={idx} className="mb-10 border border-gray-200 rounded-lg">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4 pb-3 p-3">
              <div className="flex items-center gap-3">
                {/* VLAN Badge */}

              <span
                  className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-gradient-to-r from-pink-50 to-rose-50
                 px-3 py-1 text-xs font-semibold tracking-wide text-pink-700 shadow-sm
                 ring-1 ring-inset ring-pink-100"
                >
                  <span className="h-2 w-2 rounded-full bg-pink-500" />

                  VLAN  {item.vlan?.vlan || "-"}
                </span>

                {/* VLAN Name */}
                <h3 className="text-sm font-bold text-gray-800">
                 {item.vlan?.vlanName || "Unknown Location"}
                </h3>
              </div>

              {/* Optional Title */}
              {title && (
                <span className="text-sm text-gray-500 font-medium">
                  {title}
                </span>
              )}
            </div>
            

            {/* Chart */}
            {!chartOnly && chartData && <SessionByDayChart data={chartData} />}

            {/* Table */}
            {!chartOnly && tableData && (
              <div className="mt-5">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Day
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Sessions
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Download (GB)
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Upload (GB)
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Total (GB)
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                        Cumulative Total(GB)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map((row, i) => (
                      <tr key={i} className="border-b border-gray-100">
                        <td className="px-4 py-3 text-sm">
                          {(row.day_label &&
                            moment(row.day_label).format(
                              "dddd, MMMM Do YYYY"
                            )) ||
                            "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {Number(row.sessions)?.toLocaleString() || "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {Number(row.download_gb || 0)?.toFixed(2) || "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {Number(row.upload_gb || 0)?.toFixed(2) || "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {Number(row.total_gb || 0)?.toFixed(2) || "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {Number(row.cumulative_total_gb || 0)?.toFixed(2) || "-"}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-gray-50">
                      <td className="px-4 py-3 text-sm font-semibold">Total : {totalCount.total_rows}</td>
                      <td className="px-4 py-3 text-sm font-semibold">
                        {totalCount.sessions.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold">
                        {prettyBytes(totalCount.download * 1e9)}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold">
                        {prettyBytes(totalCount.upload * 1e9)}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold">
                        {prettyBytes(totalCount.total_total * 1e9)}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold">
                        {prettyBytes(totalCount.cumulative_total * 1e9)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}



            <div className="flex flex-col gap-3 rounded-xl   p-4 shadow-sm backdrop-blur
                md:flex-row md:items-center md:justify-between md:gap-6">
              <div className="flex min-w-0 items-center gap-3">
                {/* VLAN Badge */}
                <span
                  className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-gradient-to-r from-pink-50 to-rose-50
                 px-3 py-1 text-xs font-semibold tracking-wide text-pink-700 shadow-sm
                 ring-1 ring-inset ring-pink-100"
                >
                  <span className="h-2 w-2 rounded-full bg-pink-500" />
                  VLAN {item.vlan?.vlan || "-"}
                </span>

                {/* VLAN Name */}
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-gray-900">
                    {item.vlan?.vlanName || "Unknown Location"}
                  </h3>

                </div>
              </div>

              {/* Optional Title */}
              {title && (
                <span className="text-xs font-medium text-gray-600 md:text-sm">
                  {title}
                </span>
              )}
            </div>

          </div>
        );
      })}
    </div>
  );
};

export default SessionByDayReport;
