"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from "@iconify/react";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
import { Box, Chip, Drawer, Tooltip, Typography } from "@mui/material";
import Form from "./form/form";
import {
  GridActionsCellItem,
  GridRenderCellParams,
  GridExpandMoreIcon
} from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import {
  createVlanGroup,
  updateVlanGroup,
  vlanGroupQueryAll
} from "../../_api/vlanGroup";
import { LoadingButton } from "@mui/lab";
import VlanFilterForm from "./filterForm/filterForm";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";

export default function Page() {
  //const session = useSession();

  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    total: 100,
    page: 0,
    pageSize: 20,
    keyword: "",
    isForm: false,
    editRow: null
  });

  const setIsForm = (f) => {
    setPageState((old) => ({
      ...old,
      editRow: null,
      isForm: f
    }));
  };

  useEffect(() => {
    loadData();
  }, [pageState.page, pageState.pageSize, pageState.keyword]);

  const loadData = async (req = pageState) => {
    setPageState((old) => ({
      ...old,
      isLoading: true
    }));
    let data = await vlanGroupQueryAll({
      ...req,
      includeVlans: true,
      noUserVlanGroups: false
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
  };

  const saveData = async (formData) => {
    setPageState((old) => ({
      ...old,
      isLoading: true
    }));
    let data = await createVlanGroup(formData);
    if (data && data.id) {
      let newState = {
        ...pageState,
        page: 0,
        keyword: "",
        isLoading: false,
        isForm: false
      };
      setPageState(newState);
      if (pageState.page == 0 || pageState.keyword == "") {
        loadData(newState);
      }
    } else {
      setPageState((old) => ({
        ...old,
        isLoading: false
      }));
    }
  };

  const updateData = async (formData) => {
    setPageState((old) => ({
      ...old,
      isLoading: true
    }));
    let data = await updateVlanGroup(formData);
    if (data && data.id) {
      let newState = {
        ...pageState,
        page: 0,
        keyword: "",
        isLoading: false,
        isForm: false
      };
      setPageState(newState);
      if (pageState.page == 0 || pageState.keyword == "") {
        loadData(newState);
      }
    } else {
      setPageState((old) => ({
        ...old,
        isLoading: false
      }));
    }
  };

  const handleFormSubmit = async (formData) => {
    if (formData && formData.id) {
      await updateData(formData);
      return 0;
    }
    await saveData(formData);
  };

  const columns: GridColDef[] = [
    {
      field: "actions",
      type: "actions",
      width: 100,
      align: "right",
      getActions: (params) => [
        <GridActionsCellItem
          icon={<Icon icon="mdi:show" width={20} />}
          label="View"
          onClick={() => {
            setPageState((old) => ({
              ...old,
              isForm: true,
              editRow: params.row
            }));
          }}
        />
      ]
    },
    {
      field: "Sr",
      headerName: "#",
      width: 40,
      renderCell: (params: GridRenderCellParams) =>
        params.api.getAllRowIds().indexOf(params.id) +
        1 +
        params.api.state.pagination.paginationModel.page *
          params.api.state.pagination.paginationModel.pageSize
    },
    { field: "id", headerName: "ID", width: 80 },
    { field: "name", headerName: "Group Name", width: 100 },
    {
      field: "clientDetails",
      headerName: "Client Details",
      width: 250,
      renderCell: (params: GridRenderCellParams) => (
        <Readmore
          id="clientDetails"
          text={params.row.clientDetails || ""}
          amountOfWords={4}
        />
      )
    },
    {
      field: "description",
      headerName: "Location Desc",
      width: 200,
      renderCell: (params: GridRenderCellParams) => (
        <Readmore
          id="desc"
          text={params.row.description || ""}
          amountOfWords={3}
        />
      )
    },
    {
      field: "vlans",
      headerName: "VLANs",
      width: 300,
      renderCell: (params: GridRenderCellParams) => {
        const vlans: any[] = params.row.vlans || [];
        const totalCount = vlans.length;

        // Take only first 10
        const firstTen = vlans.slice(0, 10);

        return (
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 0.5,
              alignItems: "center"
            }}
          >
            <Typography variant="body2" sx={{ mr: 1, fontWeight: 500 }}>
              {totalCount} VLAN{totalCount > 1 ? "s" : ""}
            </Typography>

            {firstTen.map((v) => (
              <Tooltip key={v.id} title={`${v.vlan} ${v.vlanName}`}>
                <Chip
                  label={v.vlanName || v.vlan}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </Tooltip>
            ))}

            {totalCount > 10 && (
              <Tooltip
                title={vlans
                  .slice(10)
                  .map((v) => v.vlanName || v.vlan)
                  .join(", ")}
              >
                <Chip
                  label={`+${totalCount - 10} more`}
                  size="small"
                  variant="outlined"
                />
              </Tooltip>
            )}
          </Box>
        );
      }
    }
  ];

  return (
    <>
      <DefaultLayout>
        <div className="px-2">
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3">
            <div className="flex flex-row justify-center items-center gap-4">
              <Icon icon="mdi:router-network-wireless" width={30} />
              <h1 className="text-title-lg font-bold">Vlan Group Management</h1>
            </div>
            <div>
              <LoadingButton
                variant="contained"
                loading={pageState.isLoading}
                startIcon={<Icon icon="basil:add-solid" />}
                onClick={() => {
                  setIsForm(true);
                }}
              >
                Add New Group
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
                    page: 0 // Reset to first page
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

        <Drawer anchor="right" open={pageState.isForm}>
          <Form
            onCancel={() => {
              setIsForm(false);
            }}
            editRow={pageState.editRow}
            onSubmit={handleFormSubmit}
          />
        </Drawer>
      </DefaultLayout>
    </>
  );
}
