// @ts-nocheck
"use client";
import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { getPeakHoursByVlanAndDateRange } from "@/app/(ui)/_api/reports";

type Props = {
  vlan: string;
  vlanGroup?: string | null;
  from: string;
  to: string;
};

const PeakHoursChart = ({ vlan, vlanGroup = null, from, to }: Props) => {
  const [state, setState] = useState({
    series: [
      {
        name: "Total Sessions",
        data: []
      }
    ]
  });

  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [topPeakData, setTopPeakData] = useState<any>(null);
  useEffect(() => {
    const fetchPeakHoursData = async () => {
      let vlanList = [];

      if (vlan) vlanList = [vlan];
      if (vlanGroup) vlanList = vlanGroup.vlans.map((v) => v.vlan);

      try {
        setIsLoading(true);
        const data = await getPeakHoursByVlanAndDateRange({
          vlanList,
          from,
          to
        });
        if (data?.hod?.length > 0 && data?.sessions?.length > 0) {
          setTopPeakData(data);
          setCategories(data.hod);
          setState({
            series: [
              {
                name: "Total Sessions",
                data: data.sessions
              }
            ]
          });
        } else {
          setTopPeakData(null);
        }
      } catch (error) {
        console.error("Error fetching peak hours data:", error);
        setTopPeakData(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPeakHoursData();
  }, [vlan, from, to]);

  const options: ApexOptions = {
    chart: {
      type: "bar",
      height: 400,
      toolbar: {
        show: false
      }
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 3,
        barHeight: "80%",
        distributed: true,
        dataLabels: {
          position: "center"
        }
      }
    },
    dataLabels: {
      enabled: true,
      textAnchor: "start",
      style: {
        colors: ["#fff"],
        fontSize: "12px",
        fontWeight: "bold"
      },
      formatter: function (val: any) {
        return Number(val).toLocaleString();
      },
      offsetX: 10 // Position the text inside the bar
    },
    colors: [
      "#3C50E0",
      "#10B981",
      "#F59E0B",
      "#EF4444",
      "#8B5CF6",
      "#06B6D4",
      "#84CC16",
      "#F97316",
      "#EC4899",
      "#6366F1"
    ],
    grid: {
      show: true,
      borderColor: "#E5E7EB",
      strokeDashArray: 0,
      position: "back",
      xaxis: {
        lines: {
          show: true
        }
      },
      yaxis: {
        lines: {
          show: false
        }
      }
    },
    xaxis: {
      categories: categories,
      labels: {
        show: true,
        style: {
          colors: "#6B7280",
          fontSize: "12px",
          fontWeight: 500
        }
      },
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      title: {
        text: "Total Sessions",
        style: {
          fontSize: "14px",
          fontWeight: "bold",
          color: "#374151"
        }
      }
    },
    yaxis: {
      labels: {
        show: true,
        style: {
          colors: "#6B7280",
          fontSize: "12px",
          fontWeight: 500
        },
        offsetX: -10
      },
      reversed: true
    },
    title: {
      text: "Top 10 Peak Hours",
      align: "center",
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94"
      }
    },
    tooltip: {
      enabled: false
    },
    states: {
      hover: {
        filter: {
          type: "none"
        }
      },
      active: {
        filter: {
          type: "none"
        }
      }
    }
  };

  return (
    <div>
      {!isLoading && topPeakData && (
        <div className="px-4 border border-gray-200 rounded-lg">
          <ReactApexChart
            options={options}
            series={state.series}
            type="bar"
            height={400}
            width={"100%"}
          />
        </div>
      )}
      {isLoading && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">Loading Data...</div>
        </div>
      )}
      {!isLoading && !topPeakData && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No Top Peak Hours Data...</div>
        </div>
      )}
    </div>
  );
};

export default PeakHoursChart;
