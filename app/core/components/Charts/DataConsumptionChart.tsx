"use client";
import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { dataConsumptionByDay } from "@/app/(ui)/_api/reports";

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
    categories: [],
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
    labels: {
      formatter: function (value) {
        return value.toFixed(2);
      },
    },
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

const DataConsumptionChart = ({ vlan, from, to }) => {
  const [series, setSeries] = useState([]);
  const [optionsState, setOptionsState] = useState(options);
  const [pageState, setPageState] = useState({
    settings: {
      isLoading: false,
    },
    data: null,
  });

  useEffect(() => {
    loadData();
  }, [vlan, from, to]);

  const loadData = async () => {
    setPageState((old) => ({
      ...old,
      settings: {
        ...old.settings,
        isLoading: true,
      },
    }));
    let data = await dataConsumptionByDay({
      vlan,
      from,
      to,
    });

    if (data) {
      setSeries([
        {
          name: "Download (GB)",
          data: data.download_gb,
        },
        {
          name: "Upload (GB)",
          data: data.upload_gb,
        },
      ]);

      // Update options with categories
      const updatedOptions = {
        ...options,
        xaxis: {
          ...options.xaxis,
          categories: data.day_label || [],
        },
      };

      setOptionsState(updatedOptions);

      setPageState((old) => ({
        ...old,
        settings: {
          ...old.settings,
          isLoading: false,
        },
        data,
      }));
    } else {
      setPageState((old) => ({
        ...old,
        settings: {
          ...old.settings,
          isLoading: false,
        },
        data: null,
      }));
    }
  };

  return (
    <div>
      {!pageState.settings.isLoading && (
        <div className={"border border-gray-200 rounded-lg "}>
          <ReactApexChart
            options={optionsState}
            series={series}
            type="line"
            height={350}
            width={"100%"}
          />
        </div>
      )}

      {pageState.settings.isLoading && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">Loading Data...</div>
        </div>
      )}
    </div>
  );
};

export default DataConsumptionChart;
