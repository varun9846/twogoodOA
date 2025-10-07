"use client";
import React from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

const Chart: React.FC = () => {
  const series = [40, 60]; // 40% New Users, 60% Returning Users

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
        colors: ["#fff"], // white text inside slices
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

const NewReturnChart: React.FC = () => {
  const series = [40, 60]; // 40% New Users, 60% Returning Users

  return (
    <div
      id="new-return-users-section"
      className="flex flex-col md:flex-row p-2"
    >
      {/* Header Section */}
      <div className="flex flex-col ">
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
        <Chart />
      </div>
    </div>
  );
};

export default NewReturnChart;
