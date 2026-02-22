"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { GridExpandMoreIcon } from "@mui/x-data-grid";
import { queryActive } from "../../_api/sessions";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Skeleton
} from "@mui/material";
import FilterForm from "./filterForm/filterForm";
import moment from "moment";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import { useSession } from "next-auth/react";

export default function Page() {
  const session = useSession();
  const [isRoleUser, setIsRoleUser] = useState(false);
  const [isLoadingSession, setIsLoadingSession] = useState(true);

  useEffect(() => {
    if (session && session.data && session.data.user.role) {
      setIsRoleUser(session.data.user.role == "user");
      setIsLoadingSession(false);
    } else {
      setIsLoadingSession(true);
    }
  }, [session]);

  return (
    <>
      <DefaultLayout>
        <div className="px-2">
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3">
            <div>
              <h1 className="text-title-lg font-bold"> Reports </h1>
            </div>
          </div>

          {!isLoadingSession && (
            <Accordion defaultExpanded>
              <AccordionSummary
                expandIcon={<GridExpandMoreIcon />}
                aria-controls="filter"
                id="filter"
              >
                Filters
              </AccordionSummary>
              <AccordionDetails>
                <FilterForm isRoleUser={isRoleUser} />
              </AccordionDetails>
            </Accordion>
          )}
          {isLoadingSession && (
            <>
              <Skeleton height={50} />
              <Skeleton height={200} />
              <Skeleton height={100} />
            </>
          )}
        </div>
      </DefaultLayout>
    </>
  );
}
