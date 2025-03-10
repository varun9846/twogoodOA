import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from "recharts";
import {  Select, MenuItem, FormControl, InputLabel } from "@mui/material";


const FILTERS = ["Today", "3Days", "Week", "Month"];


export default function AuthSrvDashboard() {
  const [otpStats, setOtpStats] = useState({
    totalOtps: 0,
    successfulOtps: 0,
    failedOtps: 0,
  });
  const [historyData, setHistoryData] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("Month");


  useEffect(() => {
    fetchOtpStats();
    fetchHistoryData(selectedFilter);
  }, [selectedFilter]);

  

  const apiUrl="http://localhost:8081/reports/otp-report";

  const fetchOtpStats = async () => {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reportType: "todaysOtpStats" }),
    });
    const data = await res.json();
    setOtpStats(data.data[0] || {});
  };

  const fetchHistoryData = async (filter) => {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({  reportType: "history",filter:filter }),
    });
    const data = await res.json();
    setHistoryData(data.data || []);
  };


  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Auth Server Dashboard</h2>

      {/* Top Summary Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="p-4 bg-white shadow-md rounded-xl text-center">
          <h3 className="text-lg font-semibold text-gray-700">OTP Generated (Today)</h3>
          <p className="text-2xl font-bold text-blue-500">{otpStats.totalOtps || 0}</p>
        </div>
        <div className="p-4 bg-white shadow-md rounded-xl text-center">
          <h3 className="text-lg font-semibold text-gray-700">Success Auth (Today)</h3>
          <p className="text-2xl font-bold text-green-500">{otpStats.successfulOtps || 0}</p>
        </div>
        <div className="p-4 bg-white shadow-md rounded-xl text-center">
          <h3 className="text-lg font-semibold text-gray-700">Failed (Today)</h3>
          <p className="text-2xl font-bold text-red-500">{otpStats.failedOtps || 0}</p>
        </div>
      </div>

      {/* History Graph */}
      <div className="bg-white p-6 shadow-md rounded-xl mb-6 relative">
        <h3 className="text-lg font-semibold mb-4">OTP History</h3>

        {/* Small Dropdown at Top Right */}
        <div className="absolute top-4 right-4">
          <FormControl sx={{ width: 120, backgroundColor: "white" }} size="small">
            <InputLabel>Filter</InputLabel>
            <Select value={selectedFilter} onChange={(e) => setSelectedFilter(e.target.value)}>
              {FILTERS.map((filter) => (
                <MenuItem key={filter} value={filter}>
                  {filter}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>

        {/* Trend Chart with Curved Lines */}
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={historyData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="natural" dataKey="totalOtps" stroke="#8884d8" strokeWidth={3} name="Total OTPs" />
            <Line type="natural" dataKey="failedOtps" stroke="#FF5733" strokeWidth={3} name="Failed OTPs" />
            <Line type="natural" dataKey="successfulOtps" stroke="#4CAF50" strokeWidth={3} name="Successful OTPs" />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
