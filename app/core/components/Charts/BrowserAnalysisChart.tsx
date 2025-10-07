"use client";
import React from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

const BrowserAnalysisChart: React.FC = () => {
  const series = [13237, 11670, 178, 44, 11, 8, 2];

  const options: ApexOptions = {
    chart: {
      type: "pie",
      height: 400,
      toolbar: {
        show: false,
      },
      fontFamily: "Satoshi, sans-serif",
    },
    labels: ["Chrome", "Safari", "Firefox", "Opera", "MSIE", "Unknown", "Edge"],
    colors: ["#3C50E0", "#80CAEE", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#64748B"],
    dataLabels: {
      enabled: true,
      formatter: function(val: number) {
        return val.toFixed(1) + "%";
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
        highlightDataSeries: false, // disables slice color change on legend hover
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
      text: "Browser Share %",
      align: "center",
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94",
      },
    },
    tooltip: {
      enabled: false,
    },
    states: {
      hover: {
        filter: {
          type: 'none',
        }
      },
      active: {
        filter: {
          type: 'none',
        }
      }
    },
  };

  return (
    <div className="bg-white border border-gray-300 p-5 rounded-lg">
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

export default BrowserAnalysisChart;