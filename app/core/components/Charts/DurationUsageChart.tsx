import { fetchDurationUsage } from "@/app/(ui)/_api/dashboard";
import { ApexOptions } from "apexcharts";
import React, { useState, useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import { getRandomColor } from "../../utils/utils";
import LoadingSpinner from "../common/LoadingSpinner";
import { Button } from "@mui/material";

const options: ApexOptions = {
  markers: {
    size: 2,
  },
  chart: {
    height: 350,
    type: "line",
    stacked: false,
  },
  dataLabels: {
    enabled: false,
  },
  colors: [],
  plotOptions: {
    bar: {
      columnWidth: "10%",
    },
  },
  xaxis: {
    categories: [],
  },
  tooltip: {
    shared: false,
    intersect: true,
    x: {
      show: false,
    },
  },
  legend: {
    horizontalAlign: "left",
    offsetX: 40,
  },
};

interface ChartOneState {
  series: {
    name: string;
    data: number[];
  }[];
}

const ChartOne = ({ site }) => {
  const [state, setState] = useState<ChartOneState>(null);
  const [data, setData] = useState(null);
  const [optionsState, setOptionsState] = useState(null);
  const [selectedRange, setSelectedRange] = useState("1w");

  useEffect(() => {
    LoadData();
  }, [site]);

  const LoadData = async (range = selectedRange) => {
    setSelectedRange(range);
    setData(null);
    setState(null);
    const res = await fetchDurationUsage({ siteId: site.id, range });
    if (
      res &&
      res.durationusage &&
      res.durationusage.series &&
      res.durationusage.series.length > 0
    ) {
      const colors = [];
      let categories = [];
      const series = [];
      let listData = [];

      res.durationusage.series.map((r) => {
        const color = getRandomColor();
        colors.push(color);
        listData.push({
          name: r.name,
          color: color,
          dateRange: {
            start: r.data[0][0],
            end: r.data[r.data.length - 1][0],
          },
        });
        const seriesItem = {
          name: r.name,
          data: [],
        };

        const cat = [];
        r.data.map((d) => {
          cat.push(d[0]);
          seriesItem.data.push(d[1]);
        });
        categories = cat;
        series.push(seriesItem);
      });

      setOptionsState({ ...options, xaxis: { ...options.xaxis, categories }, colors });
      setData(listData);
      setState({ series });
    }
  };

  return (
    <div className="col-span-12 rounded-sm border border-stroke bg-white px-5 pb-5 pt-7.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:col-span-8">
      <div className="flex flex-wrap items-start justify-between gap-3 sm:flex-nowrap">
        <div className="flex w-full flex-wrap gap-6 sm:gap-6">
          {data &&
            data.map((r, k) => (
              <div className="flex min-w-30" key={k}>
                <span
                  className="mr-2 mt-1 flex h-4 w-full max-w-4 items-center justify-center rounded-full border"
                  style={{ borderColor: r.color }}
                >
                  <span
                    className="block h-2.5 w-full max-w-2.5 rounded-full"
                    style={{ backgroundColor: r.color }}
                  ></span>
                </span>
                <div className="w-full text-center">
                  <p
                    className="font-medium text-sm "
                    style={{ color: r.color }}
                  >
                    {r.name}
                  </p>
                  <p className="text-xs">{r.dateRange.start}</p>
                  <p className="text-xs text-center">|</p>
                  <p className="text-xs">{r.dateRange.end}</p>
                </div>
              </div>
            ))}
        </div>
        <div className="flex w-full max-w-100 justify-end">
          <div className="inline-flex items-center rounded-md bg-whiter p-1.5 dark:bg-meta-4">
            {["1w", "1m", "2m"].map((range) => (
              <Button
                key={range}
                onClick={() => LoadData(range)}
                variant={
                    selectedRange === range
                    ? "contained"
                    : "text"
                }
                size="small"
                color={
                    selectedRange === range
                    ? "primary"
                    : "info"
                }
                // className={`rounded px-3 py-1 text-xs font-medium ${
                //   selectedRange === range
                //     ? "bg-primary text-white"
                //     : "text-black dark:text-white"
                // } hover:bg-white hover:shadow-card dark:hover:bg-boxdark`}
              >
                {range === "1w"
                  ? "1 Week"
                  : range === "1m"
                  ? "1 Month"
                  : "2 Month"}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div>
        {data && (
          <>
            <div className="mb-2">
              <div id="chartOne" className="-ml-5">
                <ReactApexChart
                  options={optionsState}
                  series={state.series}
                  type="area"
                  height={350}
                  width={"100%"}
                />
              </div>
            </div>
          </>
        )}
        {!data && <LoadingSpinner />}
      </div>
    </div>
  );
};

export default ChartOne;
