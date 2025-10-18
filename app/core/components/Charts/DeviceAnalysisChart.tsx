"use client";
import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { deviceAnalysis } from "@/app/(ui)/_api/reports";

interface deviceData {
  device: string[];
  sessions: number[];
  session_percent: number[];
}

const DeviceAnalysisChart: React.FC<{ data: deviceData }> = ({ data }) => {
  const options: ApexOptions = {
    chart: {
      type: "pie",
      height: 400,
      toolbar: {
        show: false,
      },
      fontFamily: "Satoshi, sans-serif",
    },
    labels: data.device,
    colors: [
      "#F59E0B",
      "#8B5CF6",
      "#10B981",
      "#06B6D4",
      "#EF4444",
      "#6B8CFF",
      "#EC4899",
      "#64748B",
      "#84CC16",
      "#65A30D",
      "#D946EF",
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
      text: "Device Share %",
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

const DeviceAnalysisReport = ({ chartOnly, vlan, from, to }) => {
  const [deviceData, setDeviceData] = useState<deviceData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeviceData = async () => {
      if (!vlan || !from || !to) return;

      try {
        setLoading(true);
        const data = await deviceAnalysis({
          vlan,
          from,
          to,
        });

        if (data) {
          setDeviceData(data);
        }
      } catch (error) {
        console.error("Error fetching Device data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDeviceData();
  }, [vlan, from, to]);

  if (loading) {
    return (
      <div id="device-section">
        <div className="flex flex-row items-center justify-between pb-3 mt-5">
          <h4 className="text-title-sm font-bold">Device</h4>
        </div>
        <div className="flex justify-center items-center h-32">
          <div className="text-gray-500">Loading data...</div>
        </div>
      </div>
    );
  }

  if (!deviceData) {
    return (
      <div id="device-section">
        <div className="flex flex-row items-center justify-between pb-3 mt-5">
          <h4 className="text-title-sm font-bold">Device</h4>
        </div>
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No data available</div>
        </div>
      </div>
    );
  }

  // Prepare table data
  const tableRows = deviceData.device.map((device, index) => ({
    device: device,
    sessions: deviceData.sessions[index],
    session_percent: deviceData.session_percent[index],
  }));

  return (
    <div id="device-section">
      {/* Header Section */}
      <div className="flex flex-row items-center justify-between mt-5">
        <h4 className="text-title-sm font-bold">Device</h4>
      </div>

      {/* Device Analysis Description */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-700">
          The total number of connected devices exceeds 2,000, which cannot be
          fully displayed in the report. Therefore, only the top 10 devices are
          shown individually, while the rest are grouped under 'Others'.
        </p>
      </div>

      {!chartOnly && (
        <>
          {/* Device Table Section */}
          <div className="border border-gray-200 rounded-lg mb-8">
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
                {tableRows.map((row, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="px-4 py-3 text-sm">{row.device}</td>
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

      {/* Device Analysis Chart Section */}
      <div className="space-y-8 mb-5">
        <DeviceAnalysisChart data={deviceData} />
      </div>
    </div>
  );
};

export default DeviceAnalysisReport;
