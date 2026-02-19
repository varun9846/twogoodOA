"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from "@iconify/react";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
import { GridActionsCellItem, GridRenderCellParams } from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { vlanSessionQueryAll, syncVlanSession } from "../../_api/vlanSession";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { GridExpandMoreIcon } from "@mui/x-data-grid";
import VlanFilterForm from "../vlans/filterForm/filterForm";

export default function Page() {
  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [] as any[],
    total: 0,
    page: 0,
    pageSize: 20,
    keyword: ""
  });
  
  // Separate loading state for sync operation
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {

    loadData();


    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageState.page, pageState.pageSize, pageState.keyword]);

  /**
   * Loads VLANs from CMS (parent DB)
   */
  const loadData = async (req = pageState) => {
    setPageState((old) => ({
      ...old,
      isLoading: true,
    }));
    let data = await vlanSessionQueryAll({
      ...req,
      noUserVlan: false,
      includeSites: true,
      includePlans: true,
      includeCP: true,
      includeUser: true
    });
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
        data: [],
        total: 0
      }));
    }
  };


  /**
   * Syncs VLANs from CMS to backup database
   * After successful sync, reloads the data to reflect changes
   */
  const handleSync = async () => {
    setIsSyncing(true);
    
    try {
      // Sync VLANs using the current keyword filter (if any)
      const syncResult = await syncVlanSession({
        keyword: pageState.keyword || undefined
      });

      // If sync was successful, reload the data to show updated list
      if (syncResult && syncResult.success) {
        // Reload data after a short delay to ensure DB consistency
        setTimeout(() => {
          loadData();
        }, 1000);
      }
    } catch (error) {
      console.error("Sync error:", error);
    } finally {
      setIsSyncing(false);
    }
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
            icon={<Icon icon="mdi:show" width={20} />}
            label="View"
            onClick={() => {
              setPageState((old) => ({
                ...old,
                isForm: true,
                editRow: params.row,
              }));
            }}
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
      field: "vlan",
      headerName: "Vlan",
      width: 100,
    },
    {
      field: "vlanName",
      headerName: "Location Name",
      width: 250,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="desc"
            text={params.row.vlanName || ""}
            amountOfWords={4}
          />
        );
      },
    },
    {
      field: "cp",
      headerName: "Captive Portal",
      width: 250,
      renderCell: (params: GridRenderCellParams) => {
        const cp = params.row?.cp;
        if (cp && cp?.id) {
          return (
            <div>
              <p className="font-bold">{cp?.name}</p>
              <p className="text-sm font-thin">{cp?.customer}</p>
            </div>
          );
        }
        return <p>---</p>;
      },
    },
    {
      field: "site",
      headerName: "Site",
      width: 150,
      renderCell: (params: GridRenderCellParams) => {
        const site = params.row?.site;
        if (site && site?.id) {
          return (
            <div>
              <p className="font-bold">{site?.name}</p>
              <p className="text-sm font-thin">{site?.customer}</p>
            </div>
          );
        }
        return <p>---</p>;
      },
    },
    {
      field: "plans",
      headerName: "Plans",
      width: 300,
      renderCell: (params: GridRenderCellParams) => {
        let plans = "";
        let noOfPlans = 0;
        if (
          params &&
          params.row &&
          params.row.plans &&
          params.row.plans.length > 0
        ) {
          plans = params.row.plans
            .map((v) => v.planId + " " + (v.planName || ""))
            .join(", ");
          noOfPlans = params.row.plans.length;
        }
        return (
          <Readmore
            id="plans"
            text={((noOfPlans && ` (#${noOfPlans}) `) || "") + (plans || "")}
            amountOfWords={5}
          />
        );
      },
    },
    {
      field: "description",
      headerName: "Location Desc",
      width: 200,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="desc"
            text={params.row.description || ""}
            amountOfWords={3}
          />
        );
      },
    },
    {
      field: "GPSCoordinates",
      headerName: "GPS Coordinates",
      width: 150,
    },
    {
      field: "city",
      headerName: "City",
      width: 150,
    },
    {
      field: "locationType",
      headerName: "Location Type",
      width: 150,
    },
    {
      field: "ownerName",
      headerName: "Site Name",
      width: 150,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="desc"
            text={params.row.ownerName || ""}
            amountOfWords={2}
          />
        );
      },
    },
  ];

  return (
    <DefaultLayout>
      <div className="px-2">
        <Breadcrumb />
        <div className="flex flex-row items-center justify-between pb-3">
          <div className="flex flex-row justify-center items-center gap-4">
            <Icon icon="mdi:router-network-wireless" width={30} />
            <h1 className="text-title-lg font-bold">
              Vlan Session Management
            </h1>
          </div>
          <div className="flex gap-2">
            <LoadingButton
              variant="outlined"
              loading={pageState.isLoading}
              startIcon={<Icon icon="mdi:refresh" />}
              onClick={() => loadData()}
            >
              Refresh
            </LoadingButton>
            <LoadingButton
              variant="contained"
              loading={isSyncing}
              disabled={isSyncing || pageState.isLoading}
              startIcon={<Icon icon="mdi:sync" />}
              onClick={handleSync}
            >
              Sync
            </LoadingButton>
          </div>
        </div>
        <Accordion>
          <AccordionSummary expandIcon={<GridExpandMoreIcon />}>
            Filters
          </AccordionSummary>
          <AccordionDetails>
            <VlanFilterForm
              onSubmit={({ keyword }) => {
                setPageState((old) => ({
                  ...old,
                  keyword,
                  page: 0
                }));
              }}
              isLoading={pageState.isLoading}
            />
          </AccordionDetails>
        </Accordion>
      </div>
      <div className="px-2">
        <DataTable
          columns={columns}
          isPagination={true}
          {...pageState}
          onChange={(e) => {
            setPageState((old) => ({
              ...old,
              ...e
            }));
          }}
        />
      </div>
    </DefaultLayout>
  );
}

