"use client";
import React from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

const PeakHoursAnalysisChart: React.FC = () => {
  const series = [
    {
      name: "Sessions",
      data: [
        41.00, 40.00, 107.00, 263.00, 720.00, 1594.00,
        2358.00, 2383.00, 1668.00, 2094.00, 2300.00, 2422.00,
        2367.00, 2242.00, 1791.00, 1311.00, 632.00, 329.00,
        184.00, 125.00, 76.00, 44.00, 29.00, 30.00
      ],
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
      categories: [
        "12:00 AM", "1:00 AM", "2:00 AM", "3:00 AM", "4:00 AM", "5:00 AM",
        "6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
        "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
        "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM"
      ],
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
        text: "Number of Sessions",
        style: {
          fontSize: "14px",
          fontWeight: "bold",
        },
      },
      min: 0,
      max: 3000,
      tickAmount: 6,
      labels: {
        formatter: function(val: number) {
          return val.toFixed(2);
        },
      },
    },
    grid: {
      borderColor: "#f1f1f1",
    },
    title: {
      text: "Peak Hours",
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
        formatter: function(val: number) {
          return val.toFixed(2);
        },
      },
    },
  };

  return (
    <div className="bg-white border border-gray-300 p-5 rounded-lg">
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

export default PeakHoursAnalysisChart;