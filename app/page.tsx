"use client";
// @ts-nocheck
import ECommerce from "@/core/components/dashboard/E-commerce";
import { Metadata } from "next";
import DefaultLayout from "@/core/components/Layouts/DefaultLayout";

// export const metadata: Metadata = {
//   title:
//     "Free WiFi Management & Reporting",
//   description: "Free WiFi Management & Reporting",
// };

export default function AuthorizedLayout() {
  return (
    <>
      <DefaultLayout>
        <ECommerce />
      </DefaultLayout>
              {/* <ECommerce /> */}

      

    </>
  )
}