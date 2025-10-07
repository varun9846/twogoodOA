"use client";
import React from "react";
import ReactApexChart from "react-apexcharts";

const SessionByDayChart: React.FC = () => {
  const series = [
    {
      name: 'Sessions',
      data: [6145, 6424, 6198, 6383],
    },
  ];

  const options = {
    chart: {
      type: 'bar' as const,
      height: 350,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        dataLabels: {
          position: 'center',
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: function (val: number) {
        return val.toString();
      },
      style: {
        colors: ['#fff'],
      },
    },
    xaxis: {
      categories: ['11-09-2025', '10-09-2025', '09-09-2025', '08-09-2025'],
      title: { text: 'Sessions' },
    },
    yaxis: {
      title: { text: 'Date' },
    },
    colors: ['#3C50E0'],
    tooltip: { enabled: false },
    title: {
      text: 'Session By Day',
      align: 'center' as const,
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#848C94",
      },
    },
  };

  return (
    <div className="bg-white border border-gray-300 p-5 rounded-lg">
      <ReactApexChart options={options} series={series} type="bar" height={350} />
    </div>
  );
};

const SessionByDayReport = ({ chartOnly }) => {

  return (    
      
      <div id="session-report-section">
        {/* Header Section */}
        <div className="flex flex-row items-center justify-between pb-3 mt-5">
          <h3 className="text-title-lg font-bold">Session Report by Day</h3>
        </div>
{
        !chartOnly && (
          <div className="bg-white border border-gray-200 rounded-lg mb-5">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Day</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Sessions</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Download (GB)</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Upload (GB)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="px-4 py-3 text-sm">08-09-2025</td>
                <td className="px-4 py-3 text-sm">6,383</td>
                <td className="px-4 py-3 text-sm">675.89</td>
                <td className="px-4 py-3 text-sm">182.75</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="px-4 py-3 text-sm">09-09-2025</td>
                <td className="px-4 py-3 text-sm">6,198</td>
                <td className="px-4 py-3 text-sm">699.01</td>
                <td className="px-4 py-3 text-sm">174.09</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="px-4 py-3 text-sm">10-09-2025</td>
                <td className="px-4 py-3 text-sm">6,424</td>
                <td className="px-4 py-3 text-sm">755.33</td>
                <td className="px-4 py-3 text-sm">171.01</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="px-4 py-3 text-sm">11-09-2025</td>
                <td className="px-4 py-3 text-sm">6,145</td>
                <td className="px-4 py-3 text-sm">664.12</td>
                <td className="px-4 py-3 text-sm">150.72</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 text-sm font-semibold">Total</td>
                <td className="px-4 py-3 text-sm font-semibold">25,150</td>
                <td className="px-4 py-3 text-sm font-semibold">2,794.34</td>
                <td className="px-4 py-3 text-sm font-semibold">678.57</td>
              </tr>
            </tbody>
          </table>
        </div>
        )
      }
        
        {/* Session By Day Chart Section */}
        <div className="space-y-8 mb-5">
          <SessionByDayChart />
        </div>
      </div>
  );

};

export default SessionByDayReport;
