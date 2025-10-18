"use client";
import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { peakHoursAnalysis } from "@/app/(ui)/_api/reports";

interface PeakHoursData {
  hour_of_day: number[];
  hod: string[];
  sessions: number[];
  download_gb: number[];
  upload_gb: number[];
}

// Format date function
const formatDateForDisplay = (dateString: string): string => {
  const date = new Date(dateString);
  const month = date.toLocaleString("en-US", { month: "long" });
  const day = date.getDate().toString().padStart(2, "0");
  return `${month} ${day}`;
};

const PeakHoursAnalysisChart: React.FC<{ data: PeakHoursData | null }> = ({
  data,
}) => {
  if (!data) return null;

  const series = [
    {
      name: "Sessions",
      data: data.sessions,
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "area",
      height: 350,
      toolbar: {
        show: false,
      },
      fontFamily: "Satoshi, sans-serif",
    },
    stroke: {
      width: 2,
      curve: "smooth",
      colors: ["#3C50E0"],
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.3,
        stops: [0, 90, 100],
      },
    },
    markers: {
      size: 4,
      colors: ["#3C50E0"],
      strokeColors: "#fff",
      strokeWidth: 2,
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: data.hod,
      labels: {
        style: {
          fontSize: "12px",
        },
        rotate: -45,
      },
      title: {
        text: "Time of Day",
        style: {
          fontSize: "14px",
          fontWeight: "bold",
        },
      },
    },
    yaxis: {
      title: {
        text: "Sessions",
        style: {
          fontSize: "14px",
          fontWeight: "bold",
        },
      },
      min: 0,
      labels: {
        formatter: function (val: number) {
          return val.toFixed(0);
        },
      },
    },
    grid: {
      borderColor: "#f1f1f1",
    },
    title: {
      text: "Peak Hours Analysis",
      align: "center",
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94",
      },
    },
    colors: ["#3C50E0"],
    tooltip: {
      y: {
        formatter: function (val: number) {
          return val.toFixed(0);
        },
      },
    },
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

const PeakHoursAnalysisReport = ({ chartOnly, vlan, from, to }) => {
  const [peakData, setPeakData] = useState<PeakHoursData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPeakData = async () => {
      if (!vlan || !from || !to) return;

      try {
        setLoading(true);
        const data = await peakHoursAnalysis({
          vlan,
          from,
          to,
        });

        if (data) {
          setPeakData(data);
        }
      } catch (error) {
        console.error("Error fetching peak hours data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPeakData();
  }, [vlan, from, to]);

  if (loading) {
    return (
      <div id="peak-hours-section">
        <div className="flex flex-row items-center justify-between pb-3 mt-5">
          <h3 className="text-title-lg font-bold">Peak Hours Analysis</h3>
        </div>
        <div className="flex justify-center items-center h-32">
          <div className="text-gray-500">Loading data...</div>
        </div>
      </div>
    );
  }

  if (!peakData) {
    return (
      <div id="peak-hours-section">
        <div className="flex flex-row items-center justify-between pb-3 mt-5">
          <h3 className="text-title-lg font-bold">Peak Hours Analysis</h3>
        </div>
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No data</div>
        </div>
      </div>
    );
  }

  // Prepare table data
  const tableRows = peakData.hour_of_day.map((hour, index) => ({
    hour: hour,
    time: peakData.hod[index],
    sessions: Number(peakData.sessions[index]) || 0,
    download: Number(peakData.download_gb[index]) || 0,
    upload: Number(peakData.upload_gb[index]) || 0,
  }));

  return (
    <div id="peak-hours-section">
      {/* Header Section */}
      <div className="flex flex-row items-center justify-between pb-3 mt-5">
        <h3 className="text-title-lg font-bold">Peak Hours Analysis</h3>
      </div>

      {/* Peak Hours Analysis Description */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-700 mb-2">
          The report analyzes session counts from{" "}
          {from ? formatDateForDisplay(from) : ""} to{" "}
          {to ? formatDateForDisplay(to) : ""}, showing how sessions are
          distributed across each hour of the day and their share of the total.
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
              {tableRows.map((row, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="px-4 py-3 text-sm">{row.hour}</td>
                  <td className="px-4 py-3 text-sm">{row.time}</td>
                  <td className="px-4 py-3 text-sm">
                    {row.sessions.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {row.download.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-sm">{row.upload.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PeakHoursAnalysisReport;
