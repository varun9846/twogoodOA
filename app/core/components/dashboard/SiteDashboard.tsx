"use client";

import React, { useEffect, useState } from "react";
import DurationUsageChart from "../Charts/DurationUsageChart";
import DevicesByOSChart from "../Charts/DevicesByOSChart";
import TopSites from "../TopSites/TopSites";
import CardDataStats from "../CardDataStats";
import { Icon } from "@iconify/react";
import { fetchSessionSummary } from "@/app/(ui)/_api/dashboard";
import SiteSelector from "@/app/(ui)/network/sites/siteSelector/SiteSelectorTabs";
import { Paper, Skeleton } from "@mui/material";
import { Sites } from "@prisma/client";

interface SiteDashboardProps {
  site: Sites; // Ideally replace `any` with your actual site type
}

const SiteDashboard: React.FC<SiteDashboardProps> = ({ site }) => {
  const [pageState, setPageState] = useState<any>({
    summary: {
      isLoading: true,
      data: null,
    },
  });

  useEffect(() => {
    LoadSummary();
  }, [site]);

  const LoadSummary = async () => {

    setPageState((old) => ({
      ...old,
      summary: {
        data: null,
        isLoading: true,
      },
    }));
    let res = await fetchSessionSummary({
      siteId: site.id,
    });
    if (res && res.sessionsummary) {
      // setSummaryData(res.sessionsummary);
      setPageState((old) => ({
        ...old,
        summary: {
          data: res.sessionsummary,
          isLoading: false,
        },
      }));
    }
  };

  return (
    <div className="px-2 py-5">
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        <CardDataStats
          isLoading={pageState.summary.isLoading}
          title="User Connected Today"
          total={(pageState.summary.data?.totaluser) || "0"}
        >
          <Icon
            icon="iconoir:internet"
            width={30}
            className="text-green-500 dark:text-white"
          />
        </CardDataStats>
        <CardDataStats
          isLoading={pageState.summary.isLoading}
          title="Average Duration Today"
          total={(pageState.summary.data?.average_duration) || "0"}
        >
          <Icon icon="meteocons:fog-day-fill" width={30} />
        </CardDataStats>
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 mt-2">
        <DurationUsageChart site={site} />
      </div>
      <div className="grid grid-cols-1 gap-1 md:grid-cols-2 md:gap-2 mt-2 mb-10">
        <div>
          <DevicesByOSChart site={site} />
        </div>
        {
          site?.isDefault && (
            <TopSites site={site} />
          )
        }
      </div>
    </div>
  );
};

export default function Page() {
  const [selectedSite, setSelectedSite] = useState(null);

  return (
    <div className="flex flex-col h-screen">
      {/* Fixed SiteSelector */}
      <div className="shrink-0 sticky top-0 z-10 shadow-sm">
        <SiteSelector onChange={setSelectedSite} />
      </div>

      {/* Scrollable SiteDashboard */}
      <div className="flex-1 overflow-auto">
        {/* {!selectedSite && (
          <>
              {[...Array(4)].map((_, idx) => (
                <Skeleton
                  key={idx}
                  variant="rectangular"
                  className="flex-1 !h-50 rounded mt-3"
                />
              ))}
          </>
        )} */}
        {selectedSite && <SiteDashboard site={selectedSite} />}
      </div>
    </div>
  );
}
