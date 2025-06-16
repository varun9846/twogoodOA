// @ts-nocheck
import SietDashboard from "@/app/core/components/dashboard/SiteDashboard";
import { Metadata } from "next";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import { auth } from "@/auth";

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
        <SietDashboard />
      </DefaultLayout>
    </>
  )
}
