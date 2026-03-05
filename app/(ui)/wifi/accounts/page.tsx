"use client";
import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from "@iconify/react";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
import {
  GridActionsCellItem,
  GridRenderCellParams,
  GridExpandMoreIcon,
  GridRowSelectionModel,
} from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { queryAll, removeAccount } from "../../_api/accounts";
import Link from "next/link";
import momentTZ from "moment-timezone";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import FilterForm from "./filterForm/filterForm";
import { LoadingButton } from "@mui/lab";
import { AccountSearchSchemaType } from "@/app/core/models/schemas";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import { confirmAlert } from "react-confirm-alert";

function parseDescription(input: string) {
  const result: Record<string, string | undefined> = {};
  result.description = "";
  const trimmedInput = input.trim();

  // 1. Try JSON
  try {
    const parsed = JSON.parse(trimmedInput);
    if (typeof parsed === "object" && parsed !== null) {
      Object.entries(parsed).forEach(([key, value]) => {
        result[key.toLowerCase()] =
          typeof value === "string" ? value : String(value);
      });
      return result;
    }
  } catch {
    // Not JSON
  }

  // 2. Handle pipe format: phone|description
  const pipeParts = trimmedInput.split("|");
  if (pipeParts.length === 2 && /^\d{6,}/.test(pipeParts[0])) {
    result.phone = pipeParts[0];
    result.otp = pipeParts[1];
    return result;
  }

  // 3. Handle colon-separated fields (with / or space as separator)
  const fields = trimmedInput.split(/\/|\s(?=\w+?:)/); // split by / or space before a new key
  fields.forEach((part) => {
    const [keyRaw, ...valueParts] = part.trim().split(":");
    if (!keyRaw || valueParts.length === 0) return;
    const key = keyRaw.trim().toLowerCase().replace(/\s/g, "_"); // normalize key
    const value = valueParts.join(":").trim();
    if (key && value) {
      result[key] = value;
    }
  });

  // 4. Default fallback if nothing matched
  if (Object.keys(result).length === 0) {
    result.description = trimmedInput;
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
  const [selectedRowsIds, setSelectedRowsIds] = useState<GridRowSelectionModel>(
    []
  );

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
      const enrichItemWithParsedDescription = (item: any) => {
        const { description = "", ...rest } = item;
        const parsed = parseDescription(description);
        return { ...rest, ...parsed };
      };

      const processedList = data.list.map(enrichItemWithParsedDescription);
      setPageState((old) => ({
        ...old,
        isLoading: false,
        data: processedList,
      }));
    } else {
      setPageState((old) => ({
        ...old,
        isLoading: false,
        data: [],
      }));
    }
  };

  // Function to handle multi-delete
  const handleMultiDelete = async () => {
    if (selectedRowsIds.length === 0) {
      ShowToast("warning", "Please select at least one account to delete");
      return;
    }

    const selectedRows = pageState.data.filter((row) =>
      selectedRowsIds.includes(row.userid)
    );

    const userIdentifiers = selectedRows
      .map((row: any) => row.userid || row.code)
      .filter(Boolean);

    if (userIdentifiers.length === 0) {
      ShowToast("error", "No valid accounts selected for deletion");
      return;
    }

    confirmAlert({
      title: "Confirm Delete",
      message: `Are you sure you want to delete ${userIdentifiers.length} account(s)? This action cannot be undone.`,
      buttons: [
        {
          label: "Delete",
          onClick: async () => {
            setPageState((old) => ({ ...old, isLoading: true }));

            try {
              const reqData = {
                userid: userIdentifiers.join("|"),
                vlanId: pageState.filter?.vlan?.id,
              };
              const data = await removeAccount(reqData);
              setPageState((old) => ({ ...old, isLoading: false }));

              if (data && data.result === "ok") {
                loadData();
                setSelectedRowsIds([]);
              } else {
                ShowToast("error", data?.error || "Failed to delete accounts");
              }
            } catch (error) {
              setPageState((old) => ({ ...old, isLoading: false }));
              ShowToast("error", "An error occurred while deleting accounts");
            }
          },
        },
        {
          label: "Cancel",
          onClick: () => {},
        },
      ],
    });
  };

  const columns: GridColDef[] = [
    {
      field: "actions",
      type: "actions",
      width: 80,
      align: "right",
      getActions: (params) => {
        if (params.row.type !== "userid") return [];
        return [
          // eslint-disable-next-line react/jsx-key
          <Link
            href={`/wifi/accounts/show?userId=${params.row.userid}&code=${params.row.code}&vlanId=${pageState.filter.vlan.id}`}
          >
            <GridActionsCellItem
              icon={<Icon icon="mdi:show" width={20} />}
              label="View"
            />
          </Link>,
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
      field: "phone",
      headerName: "Phone",
      width: 130,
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
      field: "passport_number",
      headerName: "Passport",
      width: 130,
    },
    {
      field: "email",
      headerName: "Email",
      width: 200,
    },
    {
      field: "otp",
      headerName: "OTP",
      width: 100,
    },
    {
      field: "password",
      headerName: "Password",
      width: 150,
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
              <FilterForm
                onSubmit={submitFilter}
                onMultiDelete={handleMultiDelete}
                selectedRowsCount={selectedRowsIds.length}
              />
            </AccordionDetails>
          </Accordion>
        </div>
        <div className="px-2">
          <DataTable
            columns={columns}
            getRowId={(r) => r.userid}
            {...pageState}
            isPagination={true}
            checkboxSelection
            disableRowSelectionOnClick
            onRowSelectionModelChange={(newSelection) =>
              setSelectedRowsIds(newSelection)
            }
          />
        </div>
      </DefaultLayout>
    </>
  );
}
