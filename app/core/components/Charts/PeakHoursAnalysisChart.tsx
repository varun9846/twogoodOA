// @ts-nocheck
"use client";
import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { peakHoursAnalysis } from "@/app/(ui)/_api/reports";
import moment from "moment";

interface PeakHoursData {
  hour_of_day: number[];
  hod: string[];
  sessions: string[];
  download_gb: string[];
  upload_gb: string[];
}

const PeakHoursAnalysisChart: React.FC<{ data: PeakHoursData | null }> = ({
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
      type: "area",
      height: 350,
      toolbar: {
        show: false
      },
      fontFamily: "Satoshi, sans-serif"
    },
    stroke: {
      width: 2,
      curve: "smooth",
      colors: ["#7C3AED"]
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
            color: "#7C3AED",
            opacity: 0.4
          },
          {
            offset: 100,
            color: "#DDD6FE",
            opacity: 0.1
          }
        ]
      }
    },
    markers: {
      size: 4,
      colors: ["#7C3AED"],
      strokeColors: "#fff",
      strokeWidth: 2
    },
    dataLabels: {
      enabled: false
    },
    xaxis: {
      categories: data.hod,
      labels: {
        style: {
          fontSize: "12px"
        },
        rotate: -45
      },
      title: {
        text: "Time of Day",
        style: {
          fontSize: "14px",
          fontWeight: "bold"
        }
      }
    },
    yaxis: {
      title: {
        text: "Sessions",
        style: {
          fontSize: "14px",
          fontWeight: "bold"
        }
      },
      min: 0,
      labels: {
        formatter: function (val: number) {
          return val.toFixed(0);
        }
      }
    },
    grid: {
      borderColor: "#f1f1f1"
    },
    title: {
      text: "Peak Hours Analysis",
      align: "center",
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94"
      }
    },
    colors: ["#7C3AED"],
    tooltip: {
      y: {
        formatter: function (val: number) {
          return val.toFixed(0);
        }
      }
    }
  };

  return (
    <div className="border border-gray-300 p-5 rounded-lg">
      <ReactApexChart
        options={options}
        series={series}
        type="area"
        height={350}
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
  title?: string | null;
};

const PeakHoursAnalysisReport = ({
  chartOnly,
  vlan,
  vlanGroup = null,
  from,
  to,
  title = null
}: Props) => {
  const [peakData, setPeakData] = useState<PeakHoursData | null>(null);
  const [tableData, setTableData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPeakData = async () => {
      let vlanList = [];

      if (vlan) vlanList = [vlan];
      if (vlanGroup) vlanList = vlanGroup.vlans.map((v) => v.vlan);

      try {
        setLoading(true);
        const data = await peakHoursAnalysis({
          vlanList,
          from,
          to
        });

        if (data?.chartData?.sessions?.length > 0) {
          setPeakData(data.chartData);
          setTableData(data.tableData);
        } else {
          setPeakData(null);
        }
      } catch (error) {
        console.error("Error fetching peak hours data:", error);
        setPeakData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPeakData();
  }, [vlan, from, to]);

  return (
    <div id="peak-hours-section">
      {/* Header Section */}
      {title && (
        <div className="flex flex-row items-center justify-between pb-3 mt-5">
          <h3 className="text-title-lg font-bold">{title || ""}</h3>
        </div>
      )}
      {!loading && peakData && (
        <>
          {/* Peak Hours Analysis Description */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700 mb-2">
              The report analyzes session counts from{" "}
              {from ? moment(from).format("MMMM DD") : ""} to{" "}
              {to ? moment(to).format("MMMM DD") : ""}, showing how sessions are
              distributed across each hour of the day and their share of the
              total.
            </p>
          </div>

          {/* Peak Hours Analysis Chart Section */}
          <div className="space-y-8 mb-5">
            <PeakHoursAnalysisChart data={peakData} />
          </div>

          {!chartOnly && (
            <div className="border border-gray-200 rounded-lg mb-5">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                      Hour
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                      Time
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                      Total Sessions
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
                        <td className="px-4 py-3 text-sm">{row.hour_of_day}</td>
                        <td className="px-4 py-3 text-sm">{row.hod}</td>
                        <td className="px-4 py-3 text-sm">
                          {Number(row.sessions)?.toLocaleString() || "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {Number(row.download_gb || 0)?.toFixed(2) || "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {Number(row.upload_gb || 0)?.toFixed(2) || "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
      {!loading && !peakData && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No Peak Hours Data...</div>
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

export default PeakHoursAnalysisReport;
