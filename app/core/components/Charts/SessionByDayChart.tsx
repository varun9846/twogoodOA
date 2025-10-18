"use client";
import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { sessionByDay } from "@/app/(ui)/_api/reports";
import moment from "moment";
import prettyBytes from "pretty-bytes";

interface SessionData {
  day_label: string[];
  download_gb: number[];
  upload_gb: number[];
  sessions: number[];
}

const SessionByDayChart: React.FC<{ data: SessionData | null }> = ({
  data,
}) => {
  if (!data) return null;

  const series = [
    {
      name: "Sessions",
      data: data.sessions,
    },
  ];

  const options = {
    chart: {
      type: "bar" as const,
      height: 350,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        barHeight: "80%",
        dataLabels: {
          position: "center",
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: function (val: number) {
        return val.toString();
      },
      style: {
        colors: ["#fff"],
      },
    },
    xaxis: {
      categories: data.day_label,
      title: { text: "Sessions" },
    },
    yaxis: {
      title: { text: "Date" },
    },
    colors: ["#3C50E0"],
    tooltip: { enabled: false },
    title: {
      text: "Session By Day",
      align: "center" as const,
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94",
      },
    },
  };

  return (
    <div className="border border-gray-300 p-5 rounded-lg">
      <ReactApexChart
        options={options}
        series={series}
        type="bar"
        height={350}
      />
    </div>
  );
};

const SessionByDayReport = ({ chartOnly, vlan, from, to, title = null }) => {
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [tableData, setTableData] = useState<any>(null);
  const [totalCount, setTotalCount] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessionData = async () => {
      if (!vlan || !from || !to) return;

      try {
        setLoading(true);
        const data = await sessionByDay({
          vlan,
          from,
          to,
        });

        if (data) {
          setSessionData(data.chartData);
          setTableData(data.tableData);
          const totals = {
            sessions: data.tableData.reduce(
              (sum, row) => sum + Number(row.sessions),
              0
            ),
            download: data.tableData.reduce(
              (sum, row) => sum + Number(row.download_gb),
              0
            ),
            upload: data.tableData.reduce(
              (sum, row) => sum + Number(row.upload_gb),
              0
            ),
          };
          setTotalCount(totals);
        }
      } catch (error) {
        console.error("Error fetching session data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSessionData();
  }, [vlan, from, to]);

  return (
    <div id="session-report-section">
      {/* Header Section */}
      {title && (
        <div className="flex flex-row items-center justify-between pb-3 mt-5">
          <h3 className="text-title-lg font-bold">{title || ""}</h3>
        </div>
      )}

      {!loading && sessionData && (
        <>
          {/* Session By Day Chart Section */}
          <div className="space-y-8 mb-5">
            <SessionByDayChart data={sessionData} />
          </div>
          {!chartOnly && (
            <div className="border border-gray-200 rounded-lg mb-5">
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
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, index) => {
                    return (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="px-4 py-3 text-sm">
                          {moment(row.day_label).format("DD-MM-YYYY")}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {row.sessions.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {Number(row.download_gb)?.toFixed(2) || "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {Number(row.upload_gb)?.toFixed(2) || "-"}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 text-sm font-semibold">Total</td>
                    <td className="px-4 py-3 text-sm font-semibold">
                      {totalCount.sessions.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold">
                      {prettyBytes(totalCount.download * 1e9)}
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold">
                      {prettyBytes(totalCount.upload * 1e9)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {!loading && !sessionData && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No session data</div>
        </div>
      )}
      {loading && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">Loading Data...</div>
        </div>
      )}
    </div>
  );
};

export default SessionByDayReport;
