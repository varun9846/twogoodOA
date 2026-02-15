// @ts-nocheck
"use client";
import React, { useEffect, useState, useMemo } from "react";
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
        show: false
      },
      fontFamily: "Satoshi, sans-serif"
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
      "#D946EF"
    ],
    dataLabels: {
      enabled: true,
      formatter: function (val: number) {
        return val.toFixed(2) + "%";
      },
      style: {
        fontSize: "12px",
        fontWeight: "bold",
        colors: ["#fff"]
      },
      dropShadow: {
        enabled: false
      }
    },
    legend: {
      show: true,
      position: "bottom",
      horizontalAlign: "center",
      fontSize: "14px",
      fontWeight: 500,
      labels: {
        colors: "#333"
      },
      markers: {
        width: 12,
        height: 12,
        radius: 12
      },
      onItemHover: {
        highlightDataSeries: false
      }
    },
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: false
          }
        }
      }
    },
    title: {
      text: "Device Share %",
      align: "center",
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94"
      }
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
          }
        }
      }
    },
    states: {
      hover: {
        filter: {
          type: "lighten",
          value: 0.2
        }
      },
      active: {
        filter: {
          type: "lighten",
          value: 0.4
        }
      }
    }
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

type Props = {
  chartOnly?: boolean;
  vlan: string;
  vlanGroup?: string | null;
  from: string;
  to: string;
};

const DeviceAnalysisReport = ({
  chartOnly,
  vlan,
  vlanGroup,
  from,
  to
}: Props) => {
  const [deviceData, setDeviceData] = useState<deviceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [tableData, setTableData] = useState<any[]>([]);

  useEffect(() => {
    const fetchDeviceData = async () => {
      let vlanList = [];

      if (vlan) vlanList = [vlan];
      if (vlanGroup) vlanList = vlanGroup.vlans.map((v) => v.vlan);

      try {
        setLoading(true);
        const data = await deviceAnalysis({
          vlanList,
          from,
          to
        });

        if (
          data?.chartData?.session_percent?.length > 0 &&
          !(
            data?.chartData?.device?.length === 1 &&
            data?.chartData?.device[0] === "Others" &&
            data?.chartData?.sessions[0] === 0
          )
        ) {
          setDeviceData(data.chartData);
          setTableData(data.tableData);
        } else {
          setDeviceData(null);
          setTableData([]);
        }
      } catch (error) {
        console.error("Error fetching Device data:", error);
        setDeviceData(null);
        setTableData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDeviceData();
  }, [vlan, from, to]);

  // Filter out "Others" with 0 sessions from both chart and table data
  const filteredDeviceData = useMemo(
    () =>
      deviceData
        ? {
            device: deviceData.device.filter(
              (device, index) =>
                !(device === "Others" && deviceData.sessions[index] === 0)
            ),
            sessions: deviceData.sessions.filter(
              (session, index) =>
                !(deviceData.device[index] === "Others" && session === 0)
            ),
            session_percent: deviceData.session_percent.filter(
              (percent, index) =>
                !(
                  deviceData.device[index] === "Others" &&
                  deviceData.sessions[index] === 0
                )
            )
          }
        : null,
    [deviceData]
  );

  const filteredTableData = useMemo(
    () =>
      tableData
        ? tableData.filter(
            (row) => !(row.device === "Others" && row.sessions === 0)
          )
        : [],
    [tableData]
  );
  return (
    <div id="device-section">
      {!loading && filteredDeviceData && (
        <>
          {/* Header Section */}

          <div className="flex flex-row items-center justify-between pt-5">
            <h4 className="text-title-sm font-bold">Device</h4>
          </div>

          {/* Device Analysis Description */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              The total number of connected devices exceeds 2,000, which cannot
              be fully displayed in the report. Therefore, only the top 10
              devices are shown individually, while the rest are grouped under
              'Others'.
            </p>
          </div>

          {/* Device Analysis Chart Section */}
          <div className="space-y-8 mb-5">
            <DeviceAnalysisChart data={filteredDeviceData} />
          </div>

          {!chartOnly && filteredTableData.length > 0 && (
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
                    {filteredTableData.map((row, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="px-4 py-3 text-sm">{row.device}</td>
                        <td className="px-4 py-3 text-sm">
                          {row.sessions?.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {row.session_percent}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}

      {!loading && !filteredDeviceData && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No Device Data...</div>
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

export default DeviceAnalysisReport;
