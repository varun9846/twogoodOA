"use client";
import React, { useEffect, useState } from "react";
import { Paper, Tabs, Tab, Skeleton } from "@mui/material";
import { sitesQueryAll, sitesQueryForSiteSelector } from "@/app/(ui)/_api/sites";

export default function SiteSelector({ onChange, initialSite = null }) {
  const [sites, setSites] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(true); // New loading state

  useEffect(() => {
    loadSites();
  }, []);

  const loadSites = async () => {
    setLoading(true);
    const data = await sitesQueryForSiteSelector();
    if (data?.list?.length) {
      const sorted = [...data.list].sort((a, b) =>
        a.isDefault === b.isDefault ? 0 : a.isDefault ? -1 : 1
      );
      setSites(sorted);
      const initial = initialSite
        ? sorted.findIndex((s) => s.id === initialSite.id)
        : 0;
      setSelectedIndex(initial);
      onChange?.(sorted[initial]);
    }
    setLoading(false);
  };

  const handleChange = (event, newValue) => {
    setSelectedIndex(newValue);
    onChange?.(sites[newValue]);
  };

  // Show skeleton tabs while loading or if no sites returned
  if (loading) {
    return (
      <Paper className="!outline-none !border-none rounded-xl shadow-md p-2">
        <div className="flex w-full space-x-2">
          {[...Array(3)].map((_, idx) => (
            <Skeleton
              key={idx}
              variant="rectangular"
              className="flex-1 !h-10 rounded"
            />
          ))}
        </div>
      </Paper>
    );
  }

  if (!sites.length) {
    return (
      <>
      </>
    );
  }
  

  return (
    <Paper className="!outline-none !border-none rounded-xl shadow-md">
      <Tabs
        sx={{ minHeight: 36 }}
        variant="scrollable"
        scrollButtons="auto"
        value={selectedIndex}
        onChange={handleChange}
      >
        {sites.map((site) => (
          <Tab
            key={site.id}
            label={site.name}
            className={site.isDefault ? "!text-green-500" : ""}
            sx={{ minHeight: 36, padding: "4px 8px", fontSize: 10 }}
          />
        ))}
      </Tabs>
    </Paper>
  );
}
