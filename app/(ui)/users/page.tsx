"use client";
import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from "@iconify/react";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
import { UserModel } from "@/app/core/models";
import { useSession } from "next-auth/react";
import { createUser, updateUser, userQueryAll } from "@/app/(ui)/_api/users";
import { Drawer } from "@mui/material";
import Form from "./form/form";
import { GridActionsCellItem, GridRenderCellParams } from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { LoadingButton } from "@mui/lab";

export default function page() {
  const session = useSession();

  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    total: 100,
    page: 0,
    pageSize: 10,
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
    loadData();
  }, [pageState.page, pageState.pageSize, pageState.keyword]);

  const loadData = async (req = pageState) => {
    setPageState((old) => ({
      ...old,
      isLoading: true,
    }));
    let data = await userQueryAll(req);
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

    let data = null;
    if (formData.id) {
      data = await updateUser(formData);
    } else {
      data = await createUser(formData);
    }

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
      field: "name",
      headerName: "Name",
      width: 150,
    },
    {
      field: "email",
      headerName: "Email",
      width: 150,
    },
    {
      field: "role",
      headerName: "Role",
      width: 150,
    },
    {
      field: "organization",
      headerName: "Organization",
      width: 150,
    },
    {
      field: "dedicatedSite",
      headerName: "Dedicated Site",
      width: 150,
      renderCell: (params: GridRenderCellParams) => {
        const site = params.row?.dedicatedSite;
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
       field: "vlanGroups",
      headerName: "Vlan Groups",
      width: 300,
      renderCell: (params: GridRenderCellParams) => {
        let vlanGs = "";
        let noOfVlanGroups = 0;
        if (
          params &&
          params.row &&
          params.row.vlanGroups &&
          params.row.vlanGroups.length > 0
        ) {
          vlanGs = params.row.vlanGroups
            .map((v) => v?.vlanGroup?.name || v?.name)
            .filter(Boolean)
            .join(", ");
        }
        return (
          <Readmore
            id="vlanGroups"
            text={((noOfVlanGroups && ` (#${noOfVlanGroups}) `) || "") + (vlanGs || "")}
            amountOfWords={5}
          />
        );
      },

    },
    {
      field: "valns",
      headerName: "Vlans",
      width: 300,
      renderCell: (params: GridRenderCellParams) => {
        let vlans = "";
        let noOfVlans = 0;
        if (
          params &&
          params.row &&
          params.row.vlans &&
          params.row.vlans.length > 0
        ) {
          vlans = params.row.vlans
            .map((v) => v.vlan + " " + (v.vlanName || ""))
            .join(", ");
          noOfVlans = params.row.vlans.length;
        }
        return (
          <Readmore
            id="vlans"
            text={((noOfVlans && ` (#${noOfVlans}) `) || "") + (vlans || "")}
            amountOfWords={5}
          />
        );
      },
    },
  ];

  return (
    <>
      <DefaultLayout>
        <div className="px-2">
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3">
            <div className="flex flex-row justify-center items-center gap-4">
              <Icon icon="wpf:usershield" width={30} />
              <h1 className="text-title-lg font-bold">User Management</h1>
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
                Add New User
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

        <Drawer anchor="right" open={pageState.isForm}>
          <Form
            onCancel={() => {
              setIsForm(false);
            }}
            editRow={pageState.editRow}
            onSubmit={saveData}
          />
        </Drawer>
      </DefaultLayout>
    </>
  );
}
