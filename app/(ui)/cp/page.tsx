"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Chip, InputBase, Paper, IconButton, Drawer, Skeleton, TablePagination, Badge } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import Form from "./form/form";
import { createCP, queryAll } from "../_api/captivePortal";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import { useRouter } from 'next/navigation';
import { CaptivePortalListing } from "./componenets/CaptivePortalListing";

export default function Page() {

  const router = useRouter();

  const openCPShow = (data) => {
    router.push(`cp/show?id=${data.id}`);
  }

  return (
    <>
      <DefaultLayout>
        <div className="px-2" >
          <Breadcrumb />
        </div>

        <CaptivePortalListing
          onSelect={openCPShow}
          disableCreate={false}
        />

      </DefaultLayout>
    </>
  )
}