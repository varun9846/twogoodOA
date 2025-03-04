//                       OTP AND WIFI ACCOUNT SAME DETAIL CHARTS :


// import { useEffect, useState } from "react";
// import { 
//   PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
// } from "recharts";
// import { AuthSrvReports } from "@/app/(ui)/_api/dashboard";

// const OTP_REPORT_TYPES = [
//   { key: "totNumOtps", label: "Total OTPs" },
//   { key: "totNumExpireOtps", label: "Expired OTPs" },
//   { key: "totNumRegenerateOtps", label: "Regenerated OTPs" },
//   { key: "totNumFailedOtps", label: "Failed OTPs" },
//   { key: "totNumSuccessOtps", label: "Successful OTPs" },
// ];

// const WIFI_REPORT_TYPES = [
//   { key: "totNumWifiAcc", label: "Total WiFi Accounts" },
//   { key: "totNumSuccessWifiAcc", label: "Successful Logins" },
//   { key: "totNumFailedWifiAcc", label: "Failed Logins" },
// ];

// export default function AuthSrvDashboard() {
//   const [otpData, setOtpData] = useState([]);
//   const [wifiData, setWifiData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28DFF"];

//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const otpResponses = await Promise.all(
//           OTP_REPORT_TYPES.map(async (report) => {
//             const res = await AuthSrvReports(report.key);
//             console.log("API Response (OTP):", res);
//             return { name: report.label, value: res.data?.[0]?.[report.label] || 0 };
//           })
//         );

//         const wifiResponses = await Promise.all(
//           WIFI_REPORT_TYPES.map(async (report) => {
//             const res = await AuthSrvReports(report.key);
//             console.log("API Response (WiFi):", res);
//             return { name: report.label, value: res.data?.[0]?.[report.label] || 0 };
//           })
//         );

//         setOtpData(otpResponses);
//         setWifiData(wifiResponses);
//       } catch (error) {
//         console.error("Error fetching report data:", error);
//       }
//       setLoading(false);
//     };
//     fetchData();
//   }, []);

//   if (loading) {
//     return <div className="text-center text-lg font-semibold">Loading data...</div>;
//   }

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-6">Auth Server Dashboard</h2>

//       {/* Total Count Summary */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//         {[...otpData, ...wifiData].map((item, index) => (
//           <div key={index} className="bg-white p-4 shadow rounded-lg text-center">
//             <h3 className="text-lg font-semibold">{item.name}</h3>
//             <p className="text-xl font-bold text-blue-600">{item.value}</p>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* OTP Pie Chart */}
//         <div className="bg-white p-4 shadow rounded-lg">
//           <h3 className="text-lg font-semibold mb-2">OTP Distribution</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie data={otpData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value">
//                 {otpData.map((_, index) => (
//                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         {/* WiFi Pie Chart */}
//         <div className="bg-white p-4 shadow rounded-lg">
//           <h3 className="text-lg font-semibold mb-2">WiFi Account Distribution</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie data={wifiData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value">
//                 {wifiData.map((_, index) => (
//                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         {/* OTP Bar Chart */}
//         <div className="bg-white p-4 shadow rounded-lg">
//           <h3 className="text-lg font-semibold mb-2">OTP Statistics</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={otpData}>
//               <XAxis dataKey="name" />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="value" fill="#8884d8" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* WiFi Bar Chart */}
//         <div className="bg-white p-4 shadow rounded-lg">
//           <h3 className="text-lg font-semibold mb-2">WiFi Account Statistics</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={wifiData}>
//               <XAxis dataKey="name" />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="value" fill="#8884d8" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* OTP Line Chart */}
//         <div className="bg-white p-4 shadow rounded-lg">
//           <h3 className="text-lg font-semibold mb-2">OTP Trends</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={otpData}>
//               <XAxis dataKey="name" />
//               <YAxis />
//               <Tooltip />
//               <Line type="monotone" dataKey="value" stroke="#ff7300" strokeWidth={3} />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>

//         {/* WiFi Line Chart */}
//         <div className="bg-white p-4 shadow rounded-lg">
//           <h3 className="text-lg font-semibold mb-2">WiFi Trends</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={wifiData}>
//               <XAxis dataKey="name" />
//               <YAxis />
//               <Tooltip />
//               <Line type="monotone" dataKey="value" stroke="#ff7300" strokeWidth={3} />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
        
//         {/* OTP Radar Chart - Comparison */}
//         <div className="bg-white p-4 shadow rounded-lg">
//           <h3 className="text-lg font-semibold mb-2">OTP Comparison</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <RadarChart cx="50%" cy="50%" outerRadius="80%" data={otpData}>
//               <PolarGrid />
//               <PolarAngleAxis dataKey="name" />
//               <PolarRadiusAxis />
//               <Radar name="OTP Stats" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
//               <Tooltip />
//             </RadarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* WiFi Radar Chart - Comparison */}
//         <div className="bg-white p-4 shadow rounded-lg">
//           <h3 className="text-lg font-semibold mb-2">WiFi Comparison</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <RadarChart cx="50%" cy="50%" outerRadius="80%" data={wifiData}>
//               <PolarGrid />
//               <PolarAngleAxis dataKey="name" />
//               <PolarRadiusAxis />
//               <Radar name="WiFi Stats" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
//               <Tooltip />
//             </RadarChart>
//           </ResponsiveContainer>
//         </div>


//       </div>
//     </div>
//   );
// }





//            Differnet Details Charts 1

import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend
} from "recharts";
import { AuthSrvReports } from "@/app/(ui)/_api/dashboard";

const OTP_REPORT_TYPES = [
  { key: "totNumOtps", label: "Total OTPs" },
  { key: "totNumExpireOtps", label: "Expired OTPs" },
  { key: "totNumRegenerateOtps", label: "Regenerated OTPs" },
  { key: "totNumFailedOtps", label: "Failed OTPs" },
  { key: "totNumSuccessOtps", label: "Successful OTPs" },
];

const WIFI_REPORT_TYPES = [
  { key: "totNumWifiAcc", label: "Total WiFi Accounts" },
  { key: "totNumSuccessWifiAcc", label: "Successful Logins" },
  { key: "totNumFailedWifiAcc", label: "Failed Logins" },
];

export default function AuthSrvDashboard() {
  const [otpData, setOtpData] = useState([]);
  const [wifiData, setWifiData] = useState([]);
  const [loading, setLoading] = useState(true);
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28DFF"];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const otpResponses = await Promise.all(
          OTP_REPORT_TYPES.map(async (report) => {
            const res = await AuthSrvReports(report.key);
            return { name: report.label, value: res.data?.[0]?.[report.key] || 0 };
          })
        );

        const wifiResponses = await Promise.all(
          WIFI_REPORT_TYPES.map(async (report) => {
            const res = await AuthSrvReports(report.key);
            return { name: report.label, value: res.data?.[0]?.[report.key] || 0 };
          })
        );

        setOtpData(otpResponses);
        setWifiData(wifiResponses);
      } catch (error) {
        console.error("Error fetching report data:", error);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="text-center text-lg font-semibold">Loading data...</div>;
  }

return (
  <div className="p-6 bg-gray-100 min-h-screen">
    <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Auth Server Dashboard</h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      {/* OTP Pie Chart */}
      <div className="bg-white p-6 shadow-md rounded-xl">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">OTP Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={otpData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value" label>
              {otpData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* OTP Bar Chart */}
      <div className="bg-white p-6 shadow-md rounded-xl">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">OTP Success vs Expired</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={otpData.filter(d => d.name.includes("Successful") || d.name.includes("Expired"))}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* WiFi Line Chart */}
      <div className="bg-white p-6 shadow-md rounded-xl">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">WiFi Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={wifiData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#00C49F" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* OTP Radar Chart */}
      <div className="bg-white p-6 shadow-md rounded-xl col-span-1 md:col-span-2">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">OTP Comparison</h3>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={otpData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="name" />
            <PolarRadiusAxis />
            <Radar name="OTP Stats" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

    </div>
  </div>
);

}




// Different Details Charts 2

// import { useEffect, useState } from "react";
// import { 
//   PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend,
//   AreaChart, Area, FunnelChart, Funnel,  Treemap
// } from "recharts";
// import { AuthSrvReports } from "@/app/(ui)/_api/dashboard";

// const OTP_REPORT_TYPES = [
//   { key: "totNumOtps", label: "Total OTPs" },
//   { key: "totNumExpireOtps", label: "Expired OTPs" },
//   { key: "totNumRegenerateOtps", label: "Regenerated OTPs" },
//   { key: "totNumFailedOtps", label: "Failed OTPs" },
//   { key: "totNumSuccessOtps", label: "Successful OTPs" },
// ];

// const WIFI_REPORT_TYPES = [
//   { key: "totNumWifiAcc", label: "Total WiFi Accounts" },
//   { key: "totNumSuccessWifiAcc", label: "Successful Logins" },
//   { key: "totNumFailedWifiAcc", label: "Failed Logins" },
// ];

// export default function AuthSrvDashboard() {
//   const [otpData, setOtpData] = useState([]);
//   const [wifiData, setWifiData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28DFF"];

//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const otpResponses = await Promise.all(
//           OTP_REPORT_TYPES.map(async (report) => {
//             const res = await AuthSrvReports(report.key);
//             console.log("API Response (OTP):", res);
//             return { name: report.label, value: res.data?.[0]?.[report.label] || 0 };
//           })
//         );

//         const wifiResponses = await Promise.all(
//           WIFI_REPORT_TYPES.map(async (report) => {
//             const res = await AuthSrvReports(report.key);
//             console.log("API Response (WiFi):", res);
//             return { name: report.label, value: res.data?.[0]?.[report.label] || 0 };
//           })
//         );

//         setOtpData(otpResponses);
//         setWifiData(wifiResponses);
//       } catch (error) {
//         console.error("Error fetching report data:", error);
//       }
//       setLoading(false);
//     };
//     fetchData();
//   }, []);

//   if (loading) {
//     return <div className="text-center text-lg font-semibold">Loading data...</div>;
//   }

//   return (
//   <div className="p-6 bg-gray-100 min-h-screen">
//     <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Auth Server Dashboard</h2>

//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      
//       {/* Stacked Bar Chart */}
//       <div className="bg-white p-6 shadow-md rounded-xl">
//         <h3 className="text-lg font-semibold mb-4 text-gray-700">OTP Success vs Failure</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <BarChart data={otpData}>
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey="value" stackId="a" fill="#00C49F" />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Area Chart */}
//       <div className="bg-white p-6 shadow-md rounded-xl">
//         <h3 className="text-lg font-semibold mb-4 text-gray-700">OTP Trends</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <AreaChart data={otpData}>
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Area type="monotone" dataKey="value" stroke="#FF8042" fill="#FFBB28" />
//           </AreaChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Funnel Chart */}
//       <div className="bg-white p-6 shadow-md rounded-xl">
//         <h3 className="text-lg font-semibold mb-4 text-gray-700">OTP Process</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <FunnelChart>
//             <Funnel dataKey="value" data={otpData} isAnimationActive />
//           </FunnelChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Grouped Bar Chart */}
//       <div className="bg-white p-6 shadow-md rounded-xl col-span-1 md:col-span-2">
//         <h3 className="text-lg font-semibold mb-4 text-gray-700">OTP vs WiFi Success/Failure</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <BarChart data={[...otpData, ...wifiData]}>
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey="value" fill="#0088FE" />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>

//     </div>
//   </div>
// );

// }
