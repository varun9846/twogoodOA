"use client";
import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from "@iconify/react";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
import { UserModel } from "@/app/core/models";
import { useSession } from "next-auth/react";
import { Chip, Drawer } from "@mui/material";
import Form from "./form/form";
import {
  GridActionsCellItem,
  GridDeleteIcon,
  GridRenderCellParams,
  GridAlignment,
} from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { sitesQueryAll, createSite, updateSite } from "../../_api/sites";
import { LoadingButton } from "@mui/lab";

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
    editRow: null,
  });

  const setIsForm = (f) => {
    setPageState((old) => ({
      ...old,
      editRow: null,
      isForm: f,
    }));
  };

  useEffect(() => {
    loadData();
  }, [pageState.page, pageState.pageSize, pageState.keyword]);

  const loadData = async (req = pageState) => {
    setPageState((old) => ({
      ...old,
      isLoading: true,
    }));
    let data = await sitesQueryAll(req);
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

  const saveData = async (formData) => {
    setPageState((old) => ({
      ...old,
      isLoading: true,
    }));
    let data = await createSite(formData);
    if (data && data.id) {
      let newState = {
        ...pageState,
        page: 0,
        keyword: "",
        isLoading: false,
        isForm: false,
      };
      setPageState(newState);
      if (pageState.page == 0 || pageState.keyword == "") {
        loadData(newState);
      }
    } else {
      setPageState((old) => ({
        ...old,
        isLoading: false,
      }));
    }
  };

  const updateData = async (formData) => {
    setPageState((old) => ({
      ...old,
      isLoading: true,
    }));
    let data = await updateSite(formData);
    if (data && data.id) {
      let newState = {
        ...pageState,
        page: 0,
        keyword: "",
        isLoading: false,
        isForm: false,
      };
      setPageState(newState);
      if (pageState.page == 0 || pageState.keyword == "") {
        loadData(newState);
      }
    } else {
      setPageState((old) => ({
        ...old,
        isLoading: false,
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
              editRow: params.row,
            }));
          }}
        />,
      ],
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
      field: "name",
      headerName: "Site",
      width: 300,
      renderCell: (params: GridRenderCellParams) => {
        const { name, url, isDefault } = params.row;

        return (
          <>
            <div className="font-bold">
              {name}
              {isDefault && (
                <Chip
                  label="(Default)"
                  variant="filled"
                  size="small"
                  className="ml-2"
                  color="error"
                />
              )}
            </div>
            <p className="text-sm text-gray-500">{url}</p>
          </>
        );
      },
    },
    {
      field: "customer",
      headerName: "Customer",
      width: 200,
    },
        {
      field: "siteToken",
      headerName: "Site Token",
      width: 200,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="siteToken"
            text={params.row.siteToken || ""}
            amountOfWords={3}
          />
        );
      },
    },
    {
      field: "description",
      headerName: "Description",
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
      field: "isActive",
      headerName: "Active",
      width: 100,
      renderCell: (params: GridRenderCellParams) =>
        params.value ? (
          <Chip label="Active" color="success" size="small" />
        ) : (
          <Chip label="Disabled" color="error" size="small" />
        ),
    },
    {
      field: "isCore",
      headerName: "Deployed At",
      width: 150,
      renderCell: (params: GridRenderCellParams) =>
        params.value ? (
          <Chip label="DC Core" color="primary" size="small" />
        ) : (
          <Chip label="At Client" color="warning" variant="filled" size="small" />
        ),
    },
    {
      field: "GPSCoordinates",
      headerName: "GPS Coordinates",
      width: 150,
    },
    {
      field: "createdAt",
      headerName: "Created At",
      width: 180,
      renderCell: (params: GridRenderCellParams) =>
        new Date(params.value).toLocaleString(),
    }
  ];

  return (
    <>
      <DefaultLayout>
        <div className="px-2">
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3">
            <div className="flex flex-row justify-center items-center gap-4">
              <Icon icon="vaadin:server" width={30} />
              <h1 className="text-title-lg font-bold">Site Management</h1>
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
                Add Site
              </LoadingButton>
            </div>
          </div>
        </div>
        <div className="px-2">
          <DataTable
            columns={columns}
            isPagination={true}
            {...pageState}
            onChange={(e) => {
              setPageState((old) => ({
                ...old,
                ...e,
              }));
            }}
          />
        </div>

        <Drawer 
          anchor="right" 
          open={pageState.isForm}
          PaperProps={{
            sx: {
              backgroundColor: 'rgba(0,0,0, 0.3)', // your custom color
            }
          }}
        >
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
