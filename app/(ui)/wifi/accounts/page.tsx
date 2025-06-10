"use client";
import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from "@iconify/react";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
import {
  GridActionsCellItem,
  GridDeleteIcon,
  GridRenderCellParams,
  GridAlignment,
  GridExpandMoreIcon,
} from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { queryAll } from "../../_api/accounts";
import Link from "next/link";
import moment from "moment";
import momentTZ from "moment-timezone";
import { planQueryAllDB } from "@/app/(ui)/_api/plan";
import { formatToOptions } from "@/app/core/utils/utils";
import Select from "@/app/core/components/Select";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import FilterForm from "./filterForm/filterForm";
import { LoadingButton } from "@mui/lab";
import { AccountSearchSchemaType } from "@/app/core/models/schemas";

function parseDescription(input: string) {
  const result: {
    phone?: string;
    description?: string;
    password?: string;
    otp?: string;
    email?: string;
  } = {};

  // Try to parse as JSON
  try {
    const parsed = JSON.parse(input);

    if (typeof parsed === "object" && parsed !== null) {
      if (parsed.phone) result.phone = parsed.phone;
      if (parsed.description) result.description = parsed.description;
      if (parsed.password) result.password = parsed.password;
      if (parsed.otp) result.otp = parsed.otp;
      if (parsed.email) result.email = parsed.email;
    }
  } catch {
    // If not JSON, then raw description
    result.description = input.trim();
  }

  return result;
}

export default function Page() {
  //const session = useSession();
  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    planName: null,
    filter: null,
  });

  useEffect(() => {
    if (pageState.filter) loadData();
  }, [pageState.filter]);

  const loadData = async () => {
    setPageState((old) => ({
      ...old,
      isLoading: true,
    }));
    let data = await queryAll(pageState.filter);
    if (data && data.list && data.total) {
      setPageState((old) => ({
        ...old,
        isLoading: false,
        data: data.list,
      }));
    } else {
      setPageState((old) => ({
        ...old,
        isLoading: false,
        data: [],
      }));
    }
  };

  const columns: GridColDef[] = [
    {
      field: "actions",
      type: "actions",
      width: 80,
      align: "right",
      getActions: (params) => {
        return [
          // eslint-disable-next-line react/jsx-key
          <Link
            href={`/wifi/accounts/show?userId=${params.row.userid}&code=${params.row.code}`}
          >
            <GridActionsCellItem
              icon={<Icon icon="mdi:show" width={20} />}
              label="View"
            />
          </Link>,

          // <GridActionsCellItem
          //     icon={<Icon icon="ic:baseline-delete" width={20} />}
          //     label="Delete"
          //     onClick={(e) => {}}
          //     showInMenu
          // />,
          // <GridActionsCellItem
          //     icon={<Icon icon="ic:baseline-edit-note" width={20} />}
          //     label="Edit"
          //     onClick={(e) => {
          //       setPageState((old) => ({
          //         ...old,
          //         isForm: true,
          //         editRow: params.row
          //       }));
          //     }}
          //     showInMenu
          // />
        ];
      },
    },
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
      },
    },
    {
      field: "type",
      headerName: "Auth Type",
      width: 60,
    },
    {
      field: "creator",
      headerName: "Creator",
      width: 70,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="desc"
            text={params.row.creator || ""}
            amountOfWords={1}
          />
        );
      },
    },
    {
      field: "userid",
      headerName: "User Id",
      width: 80,
    },
    {
      field: "code",
      headerName: "Code",
      width: 60,
    },
    {
      field: "enable",
      headerName: "Enable",
      width: 50,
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
      field: "description",
      headerName: "Description",
      width: 200,
      renderCell: (params: GridRenderCellParams) => {
        const parsed = parseDescription(params.row.description || "");
        return (
          <Readmore
            id="desc_text"
            text={parsed.description || "-"}
            amountOfWords={3}
          />
        );
      },
    },
    {
      field: "desc_phone",
      headerName: "Phone",
      width: 130,
      renderCell: (params: GridRenderCellParams) => {
        const parsed = parseDescription(params.row.description || "");
        return <span>{parsed.phone || "-"}</span>;
      },
    },
    {
      field: "desc_email",
      headerName: "Email",
      width: 200,
      renderCell: (params: GridRenderCellParams) => {
        const parsed = parseDescription(params.row.description || "");
        return <span>{parsed.email || "-"}</span>;
      },
    },
    {
      field: "desc_otp",
      headerName: "OTP",
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        const parsed = parseDescription(params.row.description || "");
        return <span>{parsed.otp || "-"}</span>;
      },
    },
    {
      field: "desc_password",
      headerName: "Password",
      width: 150,
      renderCell: (params: GridRenderCellParams) => {
        const parsed = parseDescription(params.row.description || "");
        return <span>{parsed.password || "-"}</span>;
      },
    },
    {
      field: "sharing_max",
      headerName: "Sharing MAX",
      width: 100,
    },
    {
      field: "valid_from",
      headerName: "Valid From",
      width: 155,
      renderCell: (params: GridRenderCellParams) => {
        const timestamp = params.row.valid_from;
        const formatted = timestamp
          ? momentTZ
              .unix(timestamp)
              .tz("Asia/Muscat")
              .format("YYYY-MM-DD HH:mm:ss A")
          : "";
        return <Readmore id="valid_from" text={formatted} amountOfWords={3} />;
      },
    },
    {
      field: "valid_until",
      headerName: "Valid Until",
      width: 155,
      renderCell: (params: GridRenderCellParams) => {
        const timestamp = params.row.valid_until;
        const formatted = timestamp
          ? momentTZ
              .unix(timestamp)
              .tz("Asia/Muscat")
              .format("YYYY-MM-DD HH:mm:ss A")
          : "";
        return <Readmore id="valid_until" text={formatted} amountOfWords={3} />;
      },
    },
    {
      field: "login_limit",
      headerName: "Login Limit",
      width: 100,
    },
    {
      field: "login_max",
      headerName: "Login Max",
      width: 100,
    },
    {
      field: "login_count",
      headerName: "Login Count",
      width: 100,
    },
    {
      field: "create_time",
      headerName: "Create Time",
      width: 155,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="create_time"
            text={params.row.create_time || ""}
            amountOfWords={2}
          />
        );
      },
    },
    {
      field: "update_time",
      headerName: "Update Time",
      width: 155,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="update_time"
            text={params.row.update_time || ""}
            amountOfWords={2}
          />
        );
      },
    },
    {
      field: "restrict_mac",
      headerName: "Restrict MAC",
      width: 80,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="restrict_mac"
            text={params.row.restrict_mac || ""}
            amountOfWords={2}
          />
        );
      },
    },
    {
      field: "dyn_vlan",
      headerName: "Dynamic Vlan",
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="dyn_vlan"
            text={params.row.dyn_vlan || ""}
            amountOfWords={4}
          />
        );
      },
    },
  ];

  const submitFilter = (filter: AccountSearchSchemaType) => {
    console.log(filter);
    setPageState((prev) => ({ ...prev, filter: { ...filter } }));
  };

  return (
    <>
      <DefaultLayout>
        <div className="px-2">
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3">
            <div className="flex flex-row justify-center items-center gap-4">
              <Icon icon="arcticons:wifiman" width={40} />
              <h1 className="text-title-lg font-bold">Accounts Management</h1>
            </div>
            <div>
              <Link href={"accounts/add"}>
                <LoadingButton
                  variant="contained"
                  loading={pageState.isLoading}
                  startIcon={<Icon icon="basil:add-solid" />}
                >
                  Add New
                </LoadingButton>
              </Link>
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
              <FilterForm onSubmit={submitFilter} />
            </AccordionDetails>
          </Accordion>
          {/* <div className="flex flex-row items-center justify-end pb-3">
            <div className="flex-1" >
                <h3 className="text-sm text-black dark:text-white "  >
                  Plan Selector
                </h3>
                <Select
                    value={selectPlanState.selected}
                    onChange={handlePlanSelectChange}
                    options={selectPlanState.options}
                    isLoading={selectPlanState.isLoading}
                />
            </div>
          </div> */}
        </div>
        <div className="px-2">
          <DataTable
            columns={columns}
            getRowId={(r) => r.userid}
            {...pageState}
          />
        </div>
      </DefaultLayout>
    </>
  );
}
