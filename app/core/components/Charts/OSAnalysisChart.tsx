"use client";
import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { OSAnalysis } from "@/app/(ui)/_api/reports";

interface OSData {
  os: string[];
  sessions: number[];
  session_percent: number[];
}

const OSAnalysisChart: React.FC<{ data: OSData }> = ({ data }) => {
  const options: ApexOptions = {
    chart: {
      type: "pie",
      height: 400,
      toolbar: {
        show: false,
      },
      fontFamily: "Satoshi, sans-serif",
    },
    labels: data.os,
    colors: [
      "#6B8CFF",
      "#EC4899",
      "#10B981",
      "#F59E0B",
      "#EF4444",
      "#8B5CF6",
      "#06B6D4",
      "#64748B",
    ],
    dataLabels: {
      enabled: true,
      formatter: function (val: number) {
        return val.toFixed(2) + "%";
      },
      style: {
        fontSize: "12px",
        fontWeight: "bold",
        colors: ["#fff"],
      },
      dropShadow: {
        enabled: false,
      },
    },
    legend: {
      show: true,
      position: "bottom",
      horizontalAlign: "center",
      fontSize: "14px",
      fontWeight: 500,
      labels: {
        colors: "#333",
      },
      markers: {
        width: 12,
        height: 12,
        radius: 12,
      },
      onItemHover: {
        highlightDataSeries: false,
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: false,
          },
        },
      },
    },
    title: {
      text: "OS Share %",
      align: "center",
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94",
      },
    },
    tooltip: {
      enabled: true,
      y: {
        formatter: function (val: number) {
          return val.toFixed(2) + "%";
        },
        title: {
          formatter: function (seriesName: string) {
            return seriesName;
          },
        },
      },
    },
    states: {
      hover: {
        filter: {
          type: "lighten",
          value: 0.2,
        },
      },
      active: {
        filter: {
          type: "lighten",
          value: 0.4,
        },
      },
    },
  };

  const series = data.session_percent;

  return (
    <div className="border border-gray-300 p-5 rounded-lg">
      <ReactApexChart
        options={options}
        series={series}
        type="pie"
        height={400}
        width={"100%"}
      />
    </div>
  );
};

const OSAnalysisReport = ({ chartOnly, vlan, from, to }) => {
  const [osData, setOSData] = useState<OSData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOSData = async () => {
      if (!vlan || !from || !to) return;

      try {
        setLoading(true);
        const data = await OSAnalysis({
          vlan,
          from,
          to,
        });

        if (data) {
          setOSData(data);
        }
      } catch (error) {
        console.error("Error fetching OS data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOSData();
  }, [vlan, from, to]);

  if (loading) {
    return (
      <div id="os-section">
        <div className="flex flex-row items-center justify-between pb-3 mt-5">
          <h4 className="text-title-sm font-bold">OS</h4>
        </div>
        <div className="flex justify-center items-center h-32">
          <div className="text-gray-500">Loading data...</div>
        </div>
      </div>
    );
  }

  if (!osData) {
    return (
      <div id="os-section">
        <div className="flex flex-row items-center justify-between pb-3 mt-5">
          <h4 className="text-title-sm font-bold">OS</h4>
        </div>
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No data available</div>
        </div>
      </div>
    );
  }

  // Prepare table data
  const tableRows = osData.os.map((os, index) => ({
    os: os,
    sessions: osData.sessions[index],
    session_percent: osData.session_percent[index],
  }));

  return (
    <div id="os-section">
      {/* Header Section */}
      <div className="flex flex-row items-center justify-between pb-3 mt-5">
        <h4 className="text-title-sm font-bold">OS</h4>
      </div>

      {!chartOnly && (
        <>
          {/* OS Table Section */}
          <div className="border border-gray-200 rounded-lg mb-8">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                    OS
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
                {tableRows.map((row, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="px-4 py-3 text-sm">{row.os}</td>
                    <td className="px-4 py-3 text-sm">
                      {row.sessions.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-sm">{row.session_percent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* OS Analysis Chart Section */}
      <div className="space-y-8 mb-5">
        <OSAnalysisChart data={osData} />
      </div>
    </div>
  );
};

export default OSAnalysisReport;
