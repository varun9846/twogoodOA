"use client";

import React, { useEffect, useState } from "react";
import DurationUsageChart from "../Charts/DurationUsageChart";
import DevicesByOSChart from "../Charts/DevicesByOSChart";
import TopSites from "../TopSites/TopSites";
import CardDataStats from "../CardDataStats";
import { Icon } from '@iconify/react';
import {fetchSessionSummary} from '@/app/(ui)/_api/dashboard';


const ECommerce: React.FC = () => {

  const [summaryData, setSummaryData] = useState(null);

  useEffect(() =>  {
    LoadData();
  }, []);

  const LoadData = async () => {
    let res = await fetchSessionSummary();
    if (res && res.sessionsummary) {
      setSummaryData(res.sessionsummary);
    }
  }

  return (
      <div className="px-2 py-5" >
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <CardDataStats isLoading={!summaryData} title="Total Users" total={(summaryData && summaryData.totaluser) || ""}>
            <Icon icon="iconoir:internet" width={30} className="text-green-500 dark:text-white" />
          </CardDataStats>
          <CardDataStats isLoading={!summaryData} title="Average Duration" total={(summaryData && summaryData.average_duration) || ""}>
            <Icon icon="meteocons:fog-day-fill" width={30}/>
          </CardDataStats>
        </div>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 mt-2">
          <DurationUsageChart />
        </div>
        <div className="grid grid-cols-1 gap-1 md:grid-cols-2 md:gap-2 mt-2">
          <div>
            <DevicesByOSChart />
          </div>
          <TopSites />
        </div>
        
      </div>
  
  );
};

export default ECommerce;
