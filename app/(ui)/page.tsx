// @ts-nocheck
import ECommerce from "@/app/core/components/dashboard/E-commerce";
import { Metadata } from "next";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import { auth } from "@/auth";


// ************************** REPORTS API ROUTES ****************************************
// SESSION USAGE
// `https://212.72.29.76:8443/apis/v2/sites/all/reports/sessionusage?&startDate=2023-10-15&endDate=2023-12-31`,
// DEVICE
// https://212.72.29.76:8443/apis/v2/sites/all/reports/device?&startDate=2023-10-15&endDate=2023-12-31
// BROWSER 
// https://212.72.29.76:8443/apis/v2/sites/all/reports/browser?&startDate=2023-10-15&endDate=2023-12-31
// OS
// https://212.72.29.76:8443/apis/v2/sites/all/reports/os?&startDate=2023-10-15&endDate=2023-12-31
// Topsite
// https://212.72.29.76:8443/apis/v2/sites/all/reports/topsite?&startDate=2023-10-15&endDate=2023-12-31
// Duration usage
// https://212.72.29.76:8443/apis/v2/sites/all/reports/durationusage?&startDate=2023-10-15&endDate=2023-12-31
// Session Summary
// https://212.72.29.76:8443/apis/v2/sites/all/reports/sessionsummary?&startDate=2023-10-15&endDate=2023-12-31
// Transaction Summary ------- 31Days only Maxiumum can be selected 
// https://212.72.29.76:8443/apis/v2/sites/all/reports/transactionsummary?&startDate=2023-10-15&endDate=2023-11-15
// Authentication Summary 
// https://212.72.29.76:8443/apis/v2/sites/all/reports/authenticationsummary?&startDate=2023-10-15&endDate=2023-11-15

export const metadata: Metadata = {
  title:
    "WiFi Management & Reporting",
  description: "WiFi Management & Reporting Portal",
};

export default async function AuthorizedLayout() {

  const session = await auth();
  const isAdmin = (session && session.user && session.user.role == "admin");

  return (
    <>
      <DefaultLayout>
        {
          isAdmin && (
          <ECommerce />
        )}
      </DefaultLayout>
    </>
  )
}
