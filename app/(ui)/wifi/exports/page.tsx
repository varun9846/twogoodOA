"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
import { GridExpandMoreIcon, GridRenderCellParams } from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { queryAll } from "../../_api/exports";
import moment from "moment";
import { useSession } from "next-auth/react";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import { Chip, Button, LinearProgress, Tooltip } from "@mui/material";
import { Icon } from "@iconify/react";

export default function Page() {
  const session = useSession();

  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    page: 0,
    pageSize: 10,
    total: 0
  });

  useEffect(() => {
    if (session && session.data && session.data.user && session.data.user.id) {
      loadData();
    }
  }, [session, pageState.page, pageState.pageSize]);

  const loadData = async (req = pageState) => {
    if (session && session.data && session.data.user && session.data.user.id) {
      setPageState((old) => ({
        ...old,
        isLoading: true
      }));
      let data = await queryAll({
        userId: (session.data.user.role == "admin" ? null : session.data.user.id),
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
      ShowToast("error", "User missing");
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
      field: "User",
      headerName: "User",
      width: 150,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => {
        const user = params.row.User;
        if (!user) return "—";
    
        return (
          <div className="flex items-center gap-3 w-full">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100">
              <Icon icon="mdi:account-circle" className="text-gray-500 text-2xl" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-900">{user.name}</span>
              <span className="text-xs text-gray-500">{user.organization}</span>
            </div>
          </div>
        );
      }
    },
    {
      field: "name",
      headerName: "Name",
      width: 160
    },
    {
      field: "type",
      headerName: "Type",
      width: 120
    },
    {
      field: "description",
      headerName: "Description",
      width: 250
    },
    {
      field: "status",
      headerName: "Status",
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        let color: "default" | "error" | "success" | "warning" | "info" =
          "default";
        switch (params.value) {
          case "completed":
            color = "success";
            break;
          case "failed":
            color = "error";
            break;
          case "in_progress":
            color = "warning";
            break;
          default:
            color = "default";
        }
        return <Chip label={params.value} color={color} size="small" />;
      }
    },
    {
      field: "progress",
      headerName: "Progress",
      width: 180,
      renderCell: (params: GridRenderCellParams) => {
        const total = params.row.total || 0;
        const exported = params.row.exported || 0;
        const progress =
          total > 0 ? Math.min((exported / total) * 100, 100) : 0;

        return (
          <div style={{ width: "100%" }}>
            <LinearProgress
              variant="determinate"
              value={progress}
              style={{ height: 10, borderRadius: 5 }}
            />
            <div
              style={{ fontSize: 12, marginTop: 4 }}
            >{`${exported}/${total}`}</div>
          </div>
        );
      }
    },
    {
      field: "filePath",
      headerName: "Download",
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        return params.row.status === "completed" ? (
          <Button
            variant="text"
            color="primary"
            size="small"
            href={`file://${params.value}`}
            target="_blank"
          >
            <Icon
              icon="line-md:download-loop"
              width={30}
              className="text-sky-800 dark:text-sky-600"
            />
          </Button>
        ) : (
          params.row.status === "in_progress" && (
            <Button variant="text" color="info" size="small" disabled>
              <Icon icon="line-md:downloading-loop" width={30} />
            </Button>
          )
        );
      }
    },
    {
      field: "createdAt",
      headerName: "Started At",
      width: 140,
      renderCell: (params: GridRenderCellParams) => {
        const date = params.value && moment(params.value).format("YYYY-MM-DD HH:mm:ss");
        return <span>{date}</span>;
      }
    },
    {
      field: "finishedAt",
      headerName: "Finished At",
      width: 140,
      renderCell: (params: GridRenderCellParams) => {
        const date = params.value && moment(params.value).format("YYYY-MM-DD HH:mm:ss");
        return <span>{date}</span>;
      }
    },
    {
      field: "errorMessage",
      headerName: "Error Message",
      width: 250,
      renderCell: (params: GridRenderCellParams) => {
        const error = params.value;
        return error ? (
          <Tooltip title={error}>
            <span
              style={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "block",
                maxWidth: "100%",
                fontSize: "0.75rem"
              }}
            >
              {error}
            </span>
          </Tooltip>
        ) : (
          "-"
        );
      }
    }
  ];

  return (
    <>
      <DefaultLayout>
        <div className="px-2">
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3 ">
            <div>
              <h1 className="text-title-lg font-bold"> Exports </h1>
            </div>
          </div>
        </div>
        <div className="px-2">
          <DataTable
            columns={columns}
            getRowId={(r) => r.id}
            isPagination={true}
            getRowClassName={(params) => {
              console.log(params.row.status);
              // if (params.row.status === "failed")
              //   return "bg-rose-300 text-rose-800";
              // if (params.row.status === "completed")
              //   return "bg-green-100 text-green-800";
              if (params.row.status === "pending")
                return "bg-yellow-50 text-yellow-700 dark:bg-yellow-800 dark:text-yellow-100";

              return "";
            }}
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
      </DefaultLayout>
    </>
  );
}
