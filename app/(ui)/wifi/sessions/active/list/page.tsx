"use client";
import React, { useEffect, useState } from "react";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef"
import { GridActionsCellItem, GridRenderCellParams  } from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { logoutSession, queryActive } from "../../../../_api/sessions";
import { Icon } from '@iconify/react';
import { Tooltip } from "@mui/material";
import { confirmAlert } from "react-confirm-alert";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import { PageProps } from "@/.next/types/app/layout";

interface ActiveSessionListProps extends PageProps {
  filter?: Record<string, any> | null; // filter as an object or null
  userId?: string;                    // Assuming userId is a string
  vlanId?: any;
  sessionData?: (count: number) => void; // Function type with count as a number
  refresh?: (activityListLoadData: any) => void; // Replace `any` with the exact type if possible
}


export default function ActiveSessionList({
  filter = null,
  userId,
  vlanId,
  sessionData = () => {},
  refresh = () => {}
}: ActiveSessionListProps) {
  
  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    page: 0,
    pageSize: 10,
    total: 0,

    filter: null
  });

  useEffect(() => {
    let state = {
      ...pageState,
      filter: filter
    };
    if (!filter && userId) {
      state = {
        ...pageState,
        filter: {
          userId,
          vlan: { id: vlanId }
        }
      };
    }
    setPageState(state);
    loadData(state);
    refresh(loadData);
  }, [filter, userId, vlanId]);

  const loadData = async (req = pageState) => {
    setPageState(old => ({ 
      ...old, 
      isLoading: true 
    }))
    let data = await queryActive({
      ...req.filter,
      page: req.page,
      pageSize: req.pageSize,        
    });
    if (data) {
      setPageState(old => ({ 
        ...old, 
        isLoading: false,
        data: data.list,
        total: data.total
      }));
      sessionData(data.total);
    } else {
      setPageState(old => ({ 
        ...old, 
        isLoading: false
      }));
    }
  }

  const logout = async (mac) => {
    const doLogout = async (mac) => {
      setPageState(old => ({
        ...old, 
        isLoading: true 
      }))
      let data = await logoutSession(mac, pageState.filter?.vlan?.id);
      if (data) {
        ShowToast("success", "Logout Successfuly");
        loadData(pageState);
      } else {
        setPageState(old => ({ 
          ...old, 
          isLoading: false
        }));
      }
    }
    confirmAlert({
      message: `You are about to logout ${mac}`,
      buttons: [
        {
          label: 'Logout',
          onClick: async () => {
            doLogout(mac);
          }
        },
        {
          label: 'Cancel',
          onClick: async () => {
          }
        }
      ]
    });
  }

  const columns: GridColDef[] = [
      {
        field: 'actions',
        type: 'actions',
        width: 40,
        align: "right",
        getActions: (params) => {        
            return [
              <Tooltip title="Click to Logout User">
                <GridActionsCellItem
                    icon={<Icon icon="mdi:account-network-off" width={20} />}
                    label="Logout"
                    onClick={() => {
                      if (params && params.row && params.row.client_mac)
                      logout(params.row.client_mac);
                    }}
                />
              </Tooltip>
            ];
        }
    },
    { 
      field: 'Sr', 
      headerName: '#', 
      width: 40,
      renderCell: (params: GridRenderCellParams) => {
        return ((params.api.getAllRowIds().indexOf(params.id)+1) + (params.api.state.pagination.paginationModel.page*params.api.state.pagination.paginationModel.pageSize))
      }
    },
    { 
      field: 'logged_in', 
      headerName: 'Logged IN', 
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="logged_in" text={params.row.logged_in || ""} amountOfWords={2} />
      }
    },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 80
    },
    { 
      field: 'userid', 
      headerName: 'User ID', 
      width: 120,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="userid" text={params.row.userid || ""} amountOfWords={2} />
      }
    },
    { 
      field: 'client_ip', 
      headerName: 'Client IP', 
      width: 120
    },
    { 
      field: 'client_mac', 
      headerName: 'Client MAC', 
      width: 160
    },
    { 
      field: 'vlan', 
      headerName: 'vlan', 
      width: 160
    },
    { 
      field: 'download_bandwidth', 
      headerName: 'Down Band', 
      width: 100
    },
    { 
      field: 'upload_bandwidth', 
      headerName: 'Upl Band', 
      width: 100
    },
    { 
      field: 'qos_class', 
      headerName: 'QOS', 
      width: 100
    },
    { 
      field: 'authentication_type', 
      headerName: 'Auth Type', 
      width: 200,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="authentication_type" text={params.row.authentication_type || ""} amountOfWords={2} />
      }
    }
  ];

  return (
      <DataTable
        columns={columns}
        getRowId={(r) => r.userid}
        isPagination={true}
        onChange={e => {
          setPageState(old => ({ 
            ...old,
            ...e
          }))
        }}
        slots={{
          toolbar: null
        }}
        {...pageState}
      />
  )
}