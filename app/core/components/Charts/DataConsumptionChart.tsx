"use client";
import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

type Props = {
  className?: String;
};

const DataConsumptionChart = ({ className }: Props) => {
  const [state] = useState({
    series: [
      {
        name: "download_gb",
        data: [670, 700, 750, 670, 700, 575, 664],
      },
      {
        name: "upload_gb",
        data: [180, 175, 170, 182, 152, 178, 150],
      },
    ],
  });

  const options: ApexOptions = {
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "left",
    },
    colors: ["#3C50E0", "#80CAEE"],
    chart: {
      fontFamily: "Satoshi, sans-serif",
      height: 350,
      type: "line",
      toolbar: {
        show: false,
      },
    },
    stroke: {
      width: [3, 3],
      curve: "smooth",
    },
    grid: {
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    markers: {
      size: 4,
      colors: "#fff",
      strokeColors: ["#3056D3", "#80CAEE"],
      strokeWidth: 3,
      strokeOpacity: 0.9,
      strokeDashArray: 0,
      fillOpacity: 1,
      discrete: [],
      hover: {
        size: undefined,
        sizeOffset: 5,
      },
    },
    xaxis: {
      categories: [
        "Sept 05",
        "Sept 06",
        "Sept 07",
        "Sept 08",
        "Sept 09",
        "Sept 10",
        "Sept 11",
      ],
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      title: {
        text: "Date",
        style: {
          fontSize: "14px",
          fontWeight: "bold",
        },
      },
    },
    yaxis: {
      title: {
        text: "GB",
        style: {
          fontSize: "14px",
          fontWeight: "bold",
        },
      },
      min: 0,
    },
    title: {
      text: "Data Consumption by Day",
      align: "center",
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94",
      },
    },
  };

  return (
    <div
      className={"border border-gray-200 bg-gray-800 rounded-lg " + className}
    >
      <ReactApexChart
        options={options}
        series={state.series}
        type="line"
        height={350}
        width={"100%"}
      />
    </div>
  );
};

export default DataConsumptionChart;
