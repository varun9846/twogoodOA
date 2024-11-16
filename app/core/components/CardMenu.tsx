import Link from "next/link";
import React, { ReactNode } from "react";

interface CardMenue {
  title: string;
  description: string;
  children: ReactNode;
  href: string;
}

const CardMenue: React.FC<CardMenue> = ({
  title,
  description,
  children,
  href
}) => {
  return (
    <Link
      href={href}
    >
    <div className="rounded-xl border border-stroke bg-white px-4 py-8 shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="flex items-end justify-between">
        <div>
          <h4 className="text-title-sm font-bold text-black dark:text-white">
            {title}
          </h4>
          <span className="text-sm font-medium">{description || "."}</span>
        </div>
        <div className="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-meta-2 dark:bg-meta-4">
          { children }
        </div>
      </div>
    </div>
    </Link>
  );
};

export default CardMenue;
