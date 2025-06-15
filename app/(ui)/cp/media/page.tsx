"use client";
import React from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import "yet-another-react-lightbox/styles.css";
import MediaComponent from "./components/MediaComponent";

export default function Page() {

  return (
    <>
      <DefaultLayout>
        <div className="px-1">
          <Breadcrumb />
        </div>
        <div className="p-4" >
          <MediaComponent />
        </div>
      </DefaultLayout>
    </>
  );
}