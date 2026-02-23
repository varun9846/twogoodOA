"use client";
import { loggedInUsers } from "@/app/(ui)/_api/reports";
import React, { useEffect, useState } from "react";

const formatDateTime = (dateString: string | null | undefined): string => {
  if (!dateString) return "-";
  try {
    const date = new Date(dateString);
    const formatedDate = date.toLocaleDateString("en-IN", {
      timeZone: "Asia/Muscat",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });

    return formatedDate
  } catch {
    return "-";
  }
};

export default function Page({
  vlan,
  vlanGroup = null,
  from,
  to,
  title = null
}) {
  const [tableData, setTableData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLoggedInUsersData = async () => {
      let vlanList = [];

      if (vlan) vlanList = [vlan];
      if (vlanGroup) vlanList = vlanGroup.vlans.map((v) => v.vlan);

      try {
        setLoading(true);
        const data = await loggedInUsers({
          vlanList,
          from,
          to
        });
        if (data?.tableData?.length > 0) {
          setTableData(data.tableData);
        } else {
          setTableData(null);
        }
      } catch (error) {
        console.error("Error fetching logged-in users data:", error);
        setTableData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchLoggedInUsersData();
  }, [vlan, from, to]);

  return (
    <div id="logged-in-users-section">
      {/* Header Section */}
      {title && (
        <div className="flex flex-row items-center justify-between pb-3 mt-5">
          <h3 className="text-title-lg font-bold">{title || ""}</h3>
        </div>
      )}

      {/* Table Section */}
      {!loading && tableData && (
        <div className="border border-gray-200 rounded-lg mb-5">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  VLAN
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  VLAN Name
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Logged In Users
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Last Logged-In
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Total Login Days
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Download (GB)
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Upload (GB)
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Total (GB)
                </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => {
                return (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="px-4 py-3 text-sm">{row.vlan}</td>
                    <td className="px-4 py-3 text-sm">{row.vlanname}</td>
                    <td className="px-4 py-3 text-sm">
                      {Number(row?.loggedinusers)?.toLocaleString() || "-"}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {formatDateTime(row?.last_login) || "-"}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {Number(row?.login_days)?.toLocaleString() || "-"}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {Number(row?.download || 0)?.toFixed(2) || "-"}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {Number(row?.upload || 0)?.toFixed(2) || "-"}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {Number(row?.total_gb || 0)?.toFixed(2) || "-"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {!loading && !tableData && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">No Logged-In Users Data...</div>
        </div>
      )}
      {loading && (
        <div className="flex justify-center items-center h-32">
          <div className="text-red-500">Loading Data...</div>
        </div>
      )}
    </div>
  );
}
