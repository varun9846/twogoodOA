// @ts-nocheck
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
        show: false
      },
      fontFamily: "Satoshi, sans-serif"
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
      "#64748B"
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
      text: "OS Share %",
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

const OSAnalysisReport = ({
  chartOnly,
  vlan,
  vlanGroup = null,
  from,
  to
}: Props) => {
  const [OSData, setOSData] = useState<OSData | null>(null);
  const [loading, setLoading] = useState(true);
  const [tableData, setTableData] = useState<any>(null);

  useEffect(() => {
    const fetchOSData = async () => {
      let vlanList = [];

      if (vlan) vlanList = [vlan];
      if (vlanGroup) vlanList = vlanGroup.vlans.map((v) => v.vlan);

      try {
        setLoading(true);
        const data = await OSAnalysis({
          vlanList,
          from,
          to
        });

        if (data?.chartData?.session_percent?.length > 0) {
          setOSData(data.chartData);
          setTableData(data.tableData);
        } else {
          setOSData(null);
        }
      } catch (error) {
        console.error("Error fetching OS data:", error);
        setOSData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchOSData();
  }, [vlan, from, to]);

  return (
    <div id="os-section">
      {!loading && OSData && (
        <>
          {/* Header Section */}
          <div className="flex flex-row items-center justify-between pb-3 pt-5">
            <h4 className="text-title-sm font-bold">OS</h4>
          </div>

          {/* OS Analysis Chart Section */}
          <div className="space-y-8 mb-5">
            <OSAnalysisChart data={OSData} />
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
                    {tableData.map((row, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="px-4 py-3 text-sm">{row.os}</td>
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

      {!loading && !OSData && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No OS Data...</div>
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

export default OSAnalysisReport;
