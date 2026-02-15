"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
import { GridExpandMoreIcon, GridRenderCellParams } from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { queryAll } from "../../../_api/sessions";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Paper
} from "@mui/material";
import FilterForm from "./filterForm/filterForm";
import moment from "moment";
import { useSession } from "next-auth/react";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import ExportDailog from "./exportDailogBox/exportDailogBox";
import { startSessionsExport } from "@/app/(ui)/_api/exports";
import { confirmAlert } from "react-confirm-alert";
import { bytesToHumanReadable, formatDuration } from "@/app/core/utils/utils";

const defaultExportDailogState = {
  isOpen: false,
  data: {
    name: "",
    description: ""
  }
};

export default function Page() {
  const session = useSession();

  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    page: 0,
    pageSize: 10,
    total: 0,

    filter: {
      fromDate: moment(new Date()).format("yyyy-MM-DD") + " 00:00",
      toDate: moment(new Date()).format("yyyy-MM-DD") + " 23:59",
      ipAddress: "",
      macAddress: "",
      os: "",
      source: "",
      vlan: "",
      localId: "",
      vlanName: ""
    }
  });

  const [exportDailog, setExportDailog] = useState({
    ...defaultExportDailogState
  });

  useEffect(() => {
    loadData();
  }, [pageState.page, pageState.pageSize, pageState.filter]);

  const loadData = async (req = pageState) => {
    if (
      (session &&
        session.data &&
        session.data.user &&
        session.data.user.role == "admin") ||
      (req.filter.vlan && req.filter.vlan.length > 0)
    ) {
      setPageState((old) => ({
        ...old,
        isLoading: true
      }));
      let data = await queryAll({
        ...req.filter,
        page: req.page,
        pageSize: req.pageSize
      });
      if (data && data.list && data.total) {
        setPageState((old) => ({
          ...old,
          isLoading: false,
          data: data.list,
          total: data.total
        }));
      } else {
        setPageState((old) => ({
          ...old,
          isLoading: false,
          data: [],
          total: 0
        }));
      }
    } else {
      ShowToast("info", "Select A Vlan From Filter.");
    }
  };

  const columns: GridColDef[] = [
    {
      field: "Sr",
      headerName: "#",
      width: 60,
      renderCell: (params: GridRenderCellParams) => {
        return (
          params.api.getAllRowIds().indexOf(params.id) +
          1 +
          params.api.state.pagination.paginationModel.page *
            params.api.state.pagination.paginationModel.pageSize
        );
      }
    },
    {
      field: "localId",
      headerName: "User Id",
      width: 200
    },
    {
      field: "source",
      headerName: "Source",
      width: 70,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="source"
            text={params.row.source || ""}
            amountOfWords={1}
          />
        );
      }
    },
    {
      field: "vlan",
      headerName: "Vlan",
      width: 80
    },
    {
      field: "ipAddress",
      headerName: "IP",
      width: 120
    },
    {
      field: "nasIpAddress",
      headerName: "NAS IP",
      width: 120
    },
    {
      field: "macAddress",
      headerName: "MAC",
      width: 160
    },
    {
      field: "duration",
      headerName: "Duration",
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        const durationInHours = formatDuration(params.row.duration);
        return <span>{durationInHours}</span>;
      }
    },
    {
      field: "download",
      headerName: "Download",
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        return <span>{bytesToHumanReadable(params.row.download)}</span>;
      }
    },
    {
      field: "upload",
      headerName: "Upload",
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        return <span>{bytesToHumanReadable(params.row.upload)}</span>;
      }
    },
    {
      field: "terminateCause",
      headerName: "Terminate Cause",
      width: 100
    },
    {
      field: "device",
      headerName: "Device",
      width: 100
    },
    {
      field: "os",
      headerName: "OS",
      width: 100
    },
    {
      field: "browser",
      headerName: "Browser",
      width: 100
    },
    {
      field: "siteToken",
      headerName: "Site Token",
      width: 150
    },
    {
      field: "sessionId",
      headerName: "Session ID",
      width: 100
    },
    {
      field: "userAgent",
      headerName: "User Agent",
      width: 100
    },
    {
      field: "sessionStartDatetimeLocal",
      headerName: "Start Date (Local)",
      width: 180,
      renderCell: (params: GridRenderCellParams) => {
        const date = params.row.sessionStartDatetimeLocal?.date;
        const formatted = date
          ? moment(date).format("YYYY-MM-DD HH:mm:ss")
          : "";
        return (
          <Readmore
            id="sessionStartDatetimeLocal"
            text={formatted}
            amountOfWords={2}
          />
        );
      }
    },
    {
      field: "sessionStopDatetime",
      headerName: "Stop Date (UTC)",
      width: 180,
      renderCell: (params: GridRenderCellParams) => {
        let date = params.row.sessionStopDatetime?.timestamp;
        if (date) {
          date = moment.unix(date).utc().format("YYYY-MM-DD HH:mm:ss");
        }
        return (
          <Readmore
            id="sessionStopDatetime"
            text={date || ""}
            amountOfWords={2}
          />
        );
      }
    },
    {
      field: "sessionUpdatedDatetime",
      headerName: "Updated At (UTC)",
      width: 180,
      renderCell: (params: GridRenderCellParams) => {
        let date = params.row.sessionUpdatedDatetime?.timestamp;
        if (date) {
          date = moment.unix(date).utc().format("YYYY-MM-DD HH:mm:ss");
        }
        return (
          <Readmore
            id="sessionUpdatedDatetime"
            text={date || ""}
            amountOfWords={2}
          />
        );
      }
    }
    // {
    //   field: "sessionStartDatetime",
    //   headerName: "Start Date",
    //   width: 155,
    //   renderCell: (params: GridRenderCellParams) => {
    //     let date = params.row.sessionStartDatetime.timestamp;
    //     if (date) {
    //       date = moment(date).format("YYYY-MM-DD HH:mm:SS");
    //     }
    //     return (
    //       <Readmore
    //         id="sessionStartDatetime"
    //         text={date || ""}
    //         amountOfWords={2}
    //       />
    //     );
    //   }
    // },
    // {
    //   field: "sessionStopDatetime",
    //   headerName: "Start Date",
    //   width: 155,
    //   renderCell: (params: GridRenderCellParams) => {
    //     const date = params.row.sessionStopDatetime.timestamp;
    //     return (
    //       <Readmore
    //         id="sessionStopDatetime"
    //         text={date || ""}
    //         amountOfWords={2}
    //       />
    //     );
    //   }
    // }
  ];

  const submitFilter = (d) => {
    let vlan = "";
    let vlanName = "";
    if (d.selectedVlan && d.selectedVlan.vlan) {
      vlan = d.selectedVlan.vlan;
      vlanName = d.selectedVlan.vlanName;
    }

    const filter = {
      ...d.data,
      fromDate: d.dateRange.startDate + " 00:00",
      toDate: d.dateRange.endDate + " 23:59",
      vlan,
      vlanName
    };

    setPageState((prev) => {
      return {
        ...prev,
        filter
      };
    });
  };

  const onExportClick = async () => {
    if (
      pageState.filter != null &&
      !pageState.isLoading &&
      pageState.total > 0
    ) {
      let description = "Sessions export ";
      if (pageState.filter.vlan != null) {
        description += ` of ${pageState.filter.vlan} ${pageState.filter.vlanName}`;
      }
      description += ` from ${pageState.filter.fromDate} to ${pageState.filter.toDate}`;

      setExportDailog({
        isOpen: true,
        data: {
          name: "",
          description
        }
      });
    }
  };

  const handleExport = async (exportData) => {
    if (session && session.data && session.data.user && session.data.user.id) {
      let data = await startSessionsExport({
        userId: session.data.user.id,
        ...exportData,
        ...pageState.filter
      });
      if (data) {
        confirmAlert({
          title: "Export Started",
          message:
            "Your export has started and is processing in the background. You can monitor its progress and download the file once it's ready from the Exports section.",
          buttons: [
            {
              label: "Go to Exports",
              onClick: () => {
                // Replace with your actual navigation logic
                window.location.href = "/wifi/exports";
              }
            },
            {
              label: "Close"
            }
          ]
        });
      }
    } else {
      ShowToast("info", "Export Failed: User Id not found.");
    }
  };

  return (
    <>
      <DefaultLayout>
        <div className="px-2">
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3">
            <div>
              <h1 className="text-title-lg font-bold"> Session History </h1>
            </div>
          </div>
          <Accordion>
            <AccordionSummary
              expandIcon={<GridExpandMoreIcon />}
              aria-controls="filter"
              id="filter"
            >
              Filters & Export
            </AccordionSummary>
            <AccordionDetails>
              <FilterForm
                onSubmit={submitFilter}
                onExport={onExportClick}
                canExport={pageState.total > 0}
              />
            </AccordionDetails>
          </Accordion>
        </div>
        <div className="px-2">
          <DataTable
            columns={columns}
            getRowId={(r) => r.sessionId}
            isPagination={true}
            onChange={(e) => {
              setPageState((old) => ({
                ...old,
                ...e
              }));
            }}
            slots={{
              toolbar: null
            }}
            {...pageState}
          />
        </div>
        <ExportDailog
          open={exportDailog.isOpen}
          onClose={() => {
            setExportDailog({ ...defaultExportDailogState });
          }}
          defaultValues={{ ...exportDailog.data }}
          onSubmit={handleExport}
        />
      </DefaultLayout>
    </>
  );
}
