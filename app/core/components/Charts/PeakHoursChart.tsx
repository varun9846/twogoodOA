"use client";
import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

const PeakHoursChart: React.FC = () => {
  const [state] = useState({
    series: [
      {
        name: "Total Sessions",
        data: [2450, 2200, 2100, 1950, 1850, 1750, 1650, 1550, 1450, 1350],
      },
    ],
  });

  const options: ApexOptions = {
    chart: {
      type: "bar",
      height: 400,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 3,
        barHeight: "80%",
        distributed: true,
      },
    },
    dataLabels: {
      enabled: false, // Disabled data labels on bars
    },
    colors: [
      "#3C50E0", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", 
      "#06B6D4", "#84CC16", "#F97316", "#EC4899", "#6366F1"
    ],
    grid: {
      show: true,
      borderColor: "#E5E7EB",
      strokeDashArray: 0,
      position: "back",
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: false,
        },
      },
    },
    xaxis: {
      categories: ["5:00 AM", "8:00 AM", "2:00 PM", "9:00 AM", "1:00 PM", "10:00 AM", "6:00 AM", "12:00 PM", "7:00 AM", "11:00 AM"],
      labels: {
        show: true,
        style: {
          colors: "#6B7280",
          fontSize: "12px",
          fontWeight: 500,
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      title: {
        text: "Total Sessions",
        style: {
          fontSize: "14px",
          fontWeight: "bold",
          color: "#374151",
        },
      },
    },
    yaxis: {
      labels: {
        show: true,
        style: {
          colors: "#6B7280",
          fontSize: "12px",
          fontWeight: 500,
        },
        offsetX: -10,
      },
      reversed: true,
    },
    title: {
      text: "Top 10 Peak Hours",
      align: "center",
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94",
      },
    },
    tooltip: {
      enabled: false, // Disabled hover tooltip
    },
    states: {
      hover: {
        filter: {
          type: 'none', // Disable hover effects
        }
      },
      active: {
        filter: {
          type: 'none', // Disable active state effects
        }
      }
    },
  };

  return (
    <div className="p-5 border border-gray-200 rounded-lg bg-white shadow-sm">
      <ReactApexChart
        options={options}
        series={state.series}
        type="bar"
        height={400}
        width={"100%"}
      />
    </div>
  );
};

export default PeakHoursChart;