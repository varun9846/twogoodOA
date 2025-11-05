"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef";
import { GridExpandMoreIcon, GridRenderCellParams } from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { queryActive } from "../../../_api/sessions";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Paper,
  Checkbox,
} from "@mui/material";
import FilterForm from "./filterForm/filterForm";
import moment from "moment";
import { useSession } from "next-auth/react";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import Form from "./form/form";
import { Drawer } from "@mui/material";

export default function Page() {
  const session = useSession();
  const [selectedRows, setSelectedRows] = useState([]);
  const [isLogoutDrawerOpen, setIsLogoutDrawerOpen] = useState(false);

  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    page: 0,
    pageSize: 10,
    total: 0,

    filter: {
      logged_in_start: moment(new Date()).format("yyyy-MM-DD") + " 00:00",
      logged_in_end: moment(new Date()).format("yyyy-MM-DD") + " 23:59",
      client_ip: "",
      client_mac: "",
      vlan: null,
      userId: "",
    },
  });

  useEffect(() => {
    loadData();
  }, [pageState.page, pageState.pageSize, pageState.filter]);

  const loadData = async (req = pageState) => {
    if (
      // (session &&
      //   session.data &&
      //   session.data.user &&
      //   session.data.user.role == "admin") ||
      req.filter.vlan
    ) {
      setPageState((old) => ({
        ...old,
        isLoading: true,
      }));
      let data = await queryActive({
        ...req.filter,
        page: req.page,
        pageSize: req.pageSize,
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
          total: 0,
        }));
      }
    } else {
      ShowToast("info", "Select A Vlan From Filter.");
    }
  };

  // Handle individual row selection
  const handleRowSelection = (row) => {
    setSelectedRows((prev) => {
      const isSelected = prev.some(
        (selectedRow) => selectedRow.userid === row.userid
      );
      if (isSelected) {
        return prev.filter((selectedRow) => selectedRow.userid !== row.userid);
      } else {
        return [...prev, row];
      }
    });
  };

  // Handle select all/none
  const handleSelectAll = () => {
    if (selectedRows.length === pageState.data.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows([...pageState.data]);
    }
  };

  //Logout handler function for Logout button
  const handleLogout = () => {
    setIsLogoutDrawerOpen(true);
  };

  // Cancel button handler
  const handleCancelLogout = (isRefresh = false) => {
    setIsLogoutDrawerOpen(false);
    setSelectedRows([]);

    if (isRefresh) loadData();
  };

  const columns: GridColDef[] = [
    {
      field: "selection",
      headerName: "Select",
      width: 70,
      sortable: false,
      renderHeader: () => (
        <Checkbox
          checked={
            pageState.data.length > 0 &&
            selectedRows.length === pageState.data.length
          }
          indeterminate={
            selectedRows.length > 0 &&
            selectedRows.length < pageState.data.length
          }
          onChange={handleSelectAll}
        />
      ),
      renderCell: (params: GridRenderCellParams) => (
        <Checkbox
          checked={selectedRows.some((row) => row.userid === params.row.userid)}
          onChange={() => handleRowSelection(params.row)}
        />
      ),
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
      field: "logged_in",
      headerName: "Logged IN",
      width: 160,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="logged_in"
            text={params.row.logged_in || ""}
            amountOfWords={2}
          />
        );
      },
    },
    {
      field: "status",
      headerName: "Status",
      width: 80,
    },
    {
      field: "userid",
      headerName: "User ID",
      width: 120,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="userid"
            text={params.row.userid || ""}
            amountOfWords={2}
          />
        );
      },
    },
    {
      field: "client_ip",
      headerName: "Client IP",
      width: 120,
    },
    {
      field: "client_mac",
      headerName: "Client MAC",
      width: 160,
    },
    {
      field: "vlan",
      headerName: "vlan",
      width: 160,
    },
    {
      field: "download_bandwidth",
      headerName: "Down Band",
      width: 100,
    },
    {
      field: "upload_bandwidth",
      headerName: "Upl Band",
      width: 100,
    },
    {
      field: "qos_class",
      headerName: "QOS",
      width: 100,
    },
    {
      field: "authentication_type",
      headerName: "Auth Type",
      width: 200,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <Readmore
            id="authentication_type"
            text={params.row.authentication_type || ""}
            amountOfWords={2}
          />
        );
      },
    },
  ];

  const submitFilter = (d) => {
    const filter = {
      ...d.data,
      logged_in_start: d.dateRange.startDate + " 00:00",
      logged_in_end: d.dateRange.endDate + " 23:59",
      vlan: d.selectedVlan,
    };

    setPageState((prev) => {
      return {
        ...prev,
        filter,
      };
    });
  };

  return (
    <>
      <DefaultLayout>
        <div className="px-2">
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3">
            <div>
              <h1 className="text-title-lg font-bold"> Session Monitoring </h1>
            </div>
          </div>
          <Accordion defaultExpanded >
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
                onLogout={handleLogout}
                selectedRowsCount={selectedRows.length}
              />
            </AccordionDetails>
          </Accordion>
        </div>
        <div className="px-2">
          <DataTable
            columns={columns}
            getRowId={(r) => r.userid}
            isPagination={true}
            onChange={(e) => {
              setPageState((old) => ({
                ...old,
                ...e,
              }));
            }}
            slots={{
              toolbar: null,
            }}
            {...pageState}
          />
        </div>

        {/* Drawer for Logout Confirmation */}
        <Drawer anchor="bottom" open={isLogoutDrawerOpen}>
          <Form
            selectedRows={selectedRows}
            vlanDetails={pageState.filter.vlan}
            onCancel={handleCancelLogout}
          />
        </Drawer>
      </DefaultLayout>
    </>
  );
}
