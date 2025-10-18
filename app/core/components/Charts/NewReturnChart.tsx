"use client";
import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { getNewReturnByVlanAndDateRange } from "@/app/(ui)/_api/reports";

interface NewReturnChartProps {
  vlan: string;
  from: string;
  to: string;
}

const Chart: React.FC<{ series: number[] }> = ({ series }) => {
  const options: ApexOptions = {
    chart: {
      type: "pie",
      height: 350,
      toolbar: {
        show: false,
      },
      fontFamily: "Satoshi, sans-serif",
    },
    labels: ["New Users", "Returning Users"],
    colors: ["#1F3C88", "#eb7515"],
    dataLabels: {
      enabled: true,
      formatter: function (val: number) {
        return val + "%";
      },
      style: {
        fontSize: "14px",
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
        highlightDataSeries: false, // disables slice color change on legend hover
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: false, // hide donut labels
          },
        },
      },
    },
    title: {
      text: "New vs Returning",
      align: "center",
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94",
      },
    },
    tooltip: {
      enabled: false, // disable hover tooltips
    },
    states: {
      normal: {
        filter: {
          type: "none", // no filter in normal state
        },
      },
      hover: {
        filter: {
          type: "none", // disable hover lighten
        },
      },
      active: {
        filter: {
          type: "none", // disable active state effects
        },
      },
    },
  };

  return (
    <div className="">
      <ReactApexChart
        options={options}
        series={series}
        type="pie"
        height={350}
        width={"100%"}
      />
    </div>
  );
};

const NewReturnChart: React.FC<NewReturnChartProps> = ({ vlan, from, to }) => {
  const [series, setSeries] = useState<number[]>([0, 0]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchNewReturnData = async () => {
      if (!vlan || !from || !to) return;

      try {
        setIsLoading(true);
        const data = await getNewReturnByVlanAndDateRange({ vlan, from, to });

        if (
          data &&
          data.new_user_percent !== undefined &&
          data.returning_user_percent !== undefined
        ) {
          setSeries([
            parseFloat(data.new_user_percent[0]) || 0,
            parseFloat(data.returning_user_percent[0]) || 0,
          ]);
        }
      } catch (error) {
        console.error("Error fetching new vs return data:", error);
        setSeries([0, 0]); // Fallback to zeros on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchNewReturnData();
  }, [vlan, from, to]);

  if (isLoading) {
    return (
      <div
        id="new-return-users-section"
        className="flex flex-col md:flex-row p-2"
      >
        <div className="flex flex-col">
          <h3 className="text-title-lg font-bold">
            New vs Return Users Analysis
          </h3>
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">Loading data...</p>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-gray-500">Loading chart...</div>
        </div>
      </div>
    );
  }

  return (
    <div
      id="new-return-users-section"
      className="flex flex-col md:flex-row p-2"
    >
      {/* Header Section */}
      <div className="flex flex-col">
        <h3 className="text-title-lg font-bold">
          New vs Return Users Analysis
        </h3>
        {/* Analysis Description */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-700 mb-2">
            <strong>Analysis is based on Phone number</strong>
          </p>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>
              If a phone appeared only once: <strong>New User</strong>
            </li>
            <li>
              If a phone appeared multiple times: <strong>Repeat User</strong>
            </li>
          </ul>
        </div>
      </div>

      {/* New vs Returning Chart Section */}
      <div className="flex-1 flex items-center justify-center">
        <Chart series={series} />
      </div>
    </div>
  );
};

export default NewReturnChart;
