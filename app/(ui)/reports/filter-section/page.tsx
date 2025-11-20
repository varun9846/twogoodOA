"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { GridExpandMoreIcon } from "@mui/x-data-grid";
import { queryActive } from "../../_api/sessions";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import FilterForm from "./filterForm/filterForm";
import moment from "moment";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";

export default function Page() {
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
          <Accordion defaultExpanded>
            <AccordionSummary
              expandIcon={<GridExpandMoreIcon />}
              aria-controls="filter"
              id="filter"
            >
              Filters
            </AccordionSummary>
            <AccordionDetails>
              <FilterForm />
            </AccordionDetails>
          </Accordion>
        </div>
      </DefaultLayout>
    </>
  );
}
