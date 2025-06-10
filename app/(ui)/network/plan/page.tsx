"use client";
import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from "@iconify/react";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
import { useSession } from "next-auth/react";
import { Drawer, Paper, Skeleton } from "@mui/material";
import Form from "./form/form";
import { GridActionsCellItem, GridRenderCellParams } from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { planQueryAll, syncPlans } from "../../_api/plan";
import { confirmAlert } from "react-confirm-alert";
import { LoadingButton } from "@mui/lab";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import { sitesQueryAll } from "../../_api/sites";

export default function SiteSelector() {
  //const session = useSession();

  const [pageState, setPageState] = useState({
    isLoading: true,
    sites: [],
  });

  useEffect(() => {
    loadSites();
  }, []);

  const loadSites = async (req = pageState) => {
    setPageState((old) => ({
      ...old,
      isLoading: true,
    }));
    let data = await sitesQueryAll({ noPagination: true });
    if (data && data.list && data.total) {
      setPageState((old) => ({
        ...old,
        isLoading: false,
        sites: data.list,
      }));
    } else {
      setPageState((old) => ({
        ...old,
        isLoading: false,
      }));
    }
  };

  return (
    <>
      <DefaultLayout>
        <div className="px-2">
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3">
            <div>
              <h1 className="text-title-lg font-bold"> Plan Management </h1>
            </div>
          </div>
        </div>
        <div className="px-2">
          {pageState.isLoading && (
            <div className="flex flex-col gap-4">
              <Skeleton variant="rounded" height={50} />
              <Skeleton variant="rounded" height={200} />
              <Skeleton variant="rounded" height={100} />
            </div>
          )}
          {!pageState.isLoading && pageState.sites && (
            <SiteTabs sites={pageState.sites} />
          )}
        </div>
      </DefaultLayout>
    </>
  );
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index } = props;

  return (
    <Paper
      role="tabpanel"
      hidden={value !== index}
      className="rounded-xl shadow-[6px_6px_15px_rgba(0,0,0,0.1),-6px_-6px_15px_rgba(255,255,255,0.7)] my-4"
    >
      {children}
    </Paper>
  );
}

export function SiteTabs({ sites }) {
  // Sort: default site first, rest keep their order
  const sortedSites = [...sites].sort((a, b) =>
    a.isDefault === b.isDefault ? 0 : a.isDefault ? -1 : 1
  );

  // Default index is 0 after sorting
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div className="w-full">
      <Paper className="!outline-none !border-none rounded-xl shadow-[6px_6px_15px_rgba(0,0,0,0.1),-6px_-6px_15px_rgba(255,255,255,0.7)]">
        <Tabs variant="fullWidth" value={value} onChange={handleChange}>
          {sortedSites.map((site) => (
            <Tab 
              key={site.id}
              label={site.name}
              className={`${ site.isDefault && '!text-red' }`}
            />
          ))}
        </Tabs>
      </Paper>

      {sortedSites.map((site, idx) => (
        <CustomTabPanel key={site.id} value={value} index={idx}>
          <Plans site={site} />
        </CustomTabPanel>
      ))}
    </div>
  );
}

export function Plans({site}) {

  const [pageState, setPageState] = useState({
    isLoading: true,
    data: [],
    total: 100,
    page: 0,
    pageSize: 20,
    keyword: "",
    isForm: false,
    editRow: null,
  });

  const setIsForm = (f) => {
    setPageState((old) => ({
      ...old,
      isForm: f,
    }));
  };

  useEffect(() => {
    if (site) {
      loadData({
        ...pageState,
        id: site.id
      });
    }
  }, [pageState.page, pageState.pageSize, pageState.keyword, site]);

  const loadData = async (req) => {
    setPageState((old) => ({
      ...old,
      isLoading: true,
    }));
    let data = await planQueryAll(req);
    if (data && data.list && data.total) {
      setPageState((old) => ({
        ...old,
        isLoading: false,
        data: data.list,
        total: data.total,
      }));
    } else {
      setPageState((old) => ({
        ...old,
        isLoading: false,
      }));
    }
  };

  const syncConfirm = async () => {
    confirmAlert({
      message: `You are about to Sync Plan from ${site.name} to Portal.`,
      buttons: [
        {
          label: "Yes",
          onClick: async () => {
            syncVlansToDB();
          },
        },
        {
          label: "Cancel",
        },
      ],
    });
  };

  const syncVlansToDB = async () => {
    setPageState((old) => ({
      ...old,
      isLoading: true,
    }));
    let data = await syncPlans({id: site.id});
    setPageState((old) => ({
      ...old,
      isLoading: false,
    }));
  };

  const columns: GridColDef[] = [
    {
      field: "actions",
      type: "actions",
      width: 100,
      align: "right",
      getActions: (params) => {
        return [
          <GridActionsCellItem
            icon={<Icon icon="ic:baseline-delete" width={20} />}
            label="Delete"
            onClick={(e) => {}}
            showInMenu
          />,
          <GridActionsCellItem
            icon={<Icon icon="ic:baseline-edit-note" width={20} />}
            label="Edit"
            onClick={(e) => {
              setPageState((old) => ({
                ...old,
                isForm: true,
                editRow: params.row,
              }));
            }}
            showInMenu
          />,
        ];
      },
    },
    {
      field: "Sr",
      headerName: "#",
      width: 40,
      renderCell: (params: GridRenderCellParams) => {
        return (
          params.api.getAllRowIds().indexOf(params.id) +
          1 +
          params.api.state.pagination.paginationModel.page *
            params.api.state.pagination.paginationModel.pageSize
        );
      },
    },
    {
      field: "plan_id",
      headerName: "Plan ID",
      width: 60,
    },
    {
      field: "plan_name",
      headerName: "Plan Name",
      width: 150,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="plan_name"
            text={params.row.plan_name || ""}
            amountOfWords={2}
          />
        );
      },
    },
    {
      field: "duration_mins",
      headerName: "Duration Mins",
      width: 100,
    },
    {
      field: "volume_limit",
      headerName: "Volume Limit",
      width: 100,
    },
    {
      field: "Volume_megabytes",
      headerName: "Volume MB",
      width: 100,
    },
    {
      field: "dl_limit",
      headerName: "DL Limit",
      width: 70,
    },
    {
      field: "dl_bandwidth",
      headerName: "DL bandwidth",
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="dl_bandwidth"
            text={
              (params.row.dl_bandwidth || "") +
              (params.row.dl_bandwidth_unit || "")
            }
            amountOfWords={3}
          />
        );
      },
    },
    {
      field: "up_limit",
      headerName: "UP Limit",
      width: 70,
    },
    {
      field: "up_bandwidth",
      headerName: "UP bandwidth",
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="up_bandwidth"
            text={
              (params.row.up_bandwidth || "") +
              (params.row.up_bandwidth_unit || "")
            }
            amountOfWords={3}
          />
        );
      },
    },
    {
      field: "public_ip",
      headerName: "Public IP",
      width: 70,
    },
    {
      field: "relogin",
      headerName: "Relogin",
      width: 60,
    },
  ];

  return (
    <>
        <div className="p-2">
          <div className="flex flex-row items-center justify-between">
            <div>
              <LoadingButton
                type="button"
                loading={pageState.isLoading}
                disabled={pageState.isLoading}
                variant="contained"
                size="small"
                startIcon={<Icon icon="ion:sync-circle" />}
                onClick={syncConfirm}
              >
                Sync
              </LoadingButton>
            </div>
          </div>
        </div>
        <div>
          <DataTable
            columns={columns}
            isPagination={true}
            {...pageState}
            onChange={e => {
              setPageState(old => ({ 
                ...old,
                ...e
              }))
            }}
            getRowId={ r => r.plan_id }
          />
        </div>
        {/* <Drawer 
          anchor="right" 
          open={pageState.isForm}
        >
          <Form
            onCancel={() => {
              setIsForm(false);
            }}
            editRow={pageState.editRow}
            onSubmit={saveData}
          />
        </Drawer> */}
    </>
  );
}
