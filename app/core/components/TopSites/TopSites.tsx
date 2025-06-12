"use client";

import Link from "next/link";
import Image from "next/legacy/image";
import { Icon } from '@iconify/react';
import { useEffect, useState } from "react";
import {fetchTopSites} from '@/app/(ui)/_api/dashboard';
import LoadingSpinner from "../common/LoadingSpinner";

const TopSites = ({site}) => {

  const [data, setData] = useState(null);

  useEffect(() => {
    LoadData();
  }, [site]);

  const LoadData = async () => {

    setData(null);

    let res = await fetchTopSites({siteId: site.id});

    if (res && res.length > 0) {
      const tmp = res.map((r) => (
        {
          avatar: <Icon icon="tabler:world-www" width={30} className="text-danger dark:text-white" />,
          name: r.website,
          text: r.totalvisit+" total visits",
          textCount: r.totalvisit,
        }
      ));

      setData(tmp);

    }

  }

  return (
    <div className="rounded-sm border border-stroke bg-white py-6 shadow-default dark:border-strokedark dark:bg-boxdark">
      <h4 className="mb-6 px-7.5 text-xl font-semibold text-black dark:text-white">
        Top Sites
      </h4>

      <div>
        {data && data.map((chat, key) => (
          <Link
            href="/"
            className="flex items-center gap-5 px-7 py-1 hover:bg-gray-3 dark:hover:bg-meta-4"
            key={key}
            
          >
            <>
              <div className="relative rounded-full">
                {chat.avatar}
              </div>

              <div className="flex flex-1 items-center justify-between">
                <div>
                  <h5 className="font-medium text-black dark:text-white">
                    {chat.name}
                  </h5>
                  <p>
                    <span className="text-sm text-black dark:text-white">
                      {chat.text}
                    </span>
                  </p>
                </div>
                {chat.textCount !== 0 && (
                  <div className="flex h-6 px-2 items-center justify-center rounded-full bg-primary">
                    <span className="text-sm font-medium text-white">
                      {" "}
                      {chat.textCount}
                    </span>
                  </div>
                )}
              </div>
            </>
          </Link>
        ))}
        {!data && (
          <LoadingSpinner />
        )}
      </div>
    </div>
  );
};

export default TopSites;
