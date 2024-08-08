"use client";
import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from '@iconify/react';
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef"
import { UserModel } from "@/app/core/models";
import { useSession } from "next-auth/react";
import { Accordion, AccordionDetails, AccordionSummary, Drawer, Typography } from "@mui/material";
import Form from "./add/form";
import { GridActionsCellItem, GridDeleteIcon, GridRenderCellParams, GridAlignment, GridExpandMoreIcon  } from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import { queryAll } from "../../_api/accounts";
import Link from "next/link";
import FilterForm from "./filterForm/filterForm";
import moment from "moment";
import { planQueryAllDB } from '@/app/(ui)/_api/plan';
import { formatToOptions } from "@/app/core/utils/utils";
import Select from "@/app/core/components/Select";


const ActionComp = () => {
  return (
    <div className="flex flex-1 flex-row justify-center items-center h-full" >
      <div>
        <Icon icon="ic:baseline-edit-note" width={20} className="text-graydark hover:text-orange-500 dark:text-white cursor-pointer" />
      </div>
      <div>
        <Icon icon="ic:baseline-delete" width={20} className="text-graydark hover:text-orange-500 cursor-pointer" />
      </div>
    </div>
  )
}


export default function Page() {
  
  //const session = useSession();
  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    planName: null,
    filter: {
      fromDate: moment(new Date()).format("yyyy-MM-DD")+" 00:00",
      toDate: moment(new Date()).format("yyyy-MM-DD")+" 23:59",
      ipAddress: "",
      macAddress: "",
      os: "",
      source: "",
      vlan: "",
      localId: ""  
    }
  });

  const [selectPlanState, setSelectPlanState] = useState({
    options: [],
    isLoading: true,
    selected: null
  });
  useEffect(() => {
    loadPlans();
  }, []);
  useEffect(() => {
    if (selectPlanState.selected) {
      loadData();
    }
  }, [pageState.filter, selectPlanState.selected]);
  const loadData = async (req = pageState, selectedPlan = selectPlanState.selected) => {
    let selectedPlanName = selectedPlan.planName;
    if (!selectedPlanName || selectedPlanName.length == 0) return;
    setPageState(old => ({ 
      ...old, 
      isLoading: true 
    }))
    let data = await queryAll({
      ...req,
      planName: selectedPlanName || "NoPlanSelected"
    });
    if (data && data.list && data.total) {
      setPageState(old => ({ 
        ...old, 
        isLoading: false,
        data: data.list      
      }));
    } else {
      setPageState(old => ({ 
        ...old, 
        isLoading: false,
        data: []
      }));
    }
  }
  const columns: GridColDef[] = [
    {
        field: 'actions',
        type: 'actions',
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
                        editRow: params.row
                      }));
                    }}
                    showInMenu
                />
            ];
        }
    },
    { 
      field: 'Sr', 
      headerName: '#', 
      width: 60,
      renderCell: (params: GridRenderCellParams) => {
        return ((params.api.getAllRowIds().indexOf(params.id)+1) + (params.api.state.pagination.paginationModel.page*params.api.state.pagination.paginationModel.pageSize))
      }
    },
    { 
      field: 'type', 
      headerName: 'Auth Type', 
      width: 60
    },
    { 
      field: 'creator', 
      headerName: 'Creator', 
      width: 70,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="desc" text={params.row.creator || ""} amountOfWords={1} />
      }
    },
    { 
      field: 'userid', 
      headerName: 'User Id', 
      width: 80
    },
    { 
      field: 'code', 
      headerName: 'Code', 
      width: 60
    },
    { 
      field: 'enable', 
      headerName: 'Enable', 
      width: 50
    },
    { 
      field: 'plan_name', 
      headerName: 'Plan Name', 
      width: 150,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="plan_name" text={params.row.plan_name || ""} amountOfWords={2} />
      }
    },
    { 
      field: 'description', 
      headerName: 'Location Desc', 
      width: 200,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="desc" text={params.row.description || ""} amountOfWords={3} />
      }
    },
    { 
      field: 'sharing_max', 
      headerName: 'Sharing MAX', 
      width: 100
    },
    { 
      field: 'valid_from', 
      headerName: 'Valid From', 
      width: 155,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="valid_from" text={params.row.valid_from || ""} amountOfWords={2} />
      }
    },
    { 
      field: 'valid_until', 
      headerName: 'Valid Until', 
      width: 155,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="valid_until" text={params.row.valid_until || ""} amountOfWords={2} />
      }
    },
    { 
      field: 'login_limit', 
      headerName: 'Login Limit', 
      width: 100
    },
    { 
      field: 'login_max', 
      headerName: 'Login Max', 
      width: 100
    },
    { 
      field: 'login_count', 
      headerName: 'Login Count', 
      width: 100
    },
    { 
      field: 'create_time', 
      headerName: 'Create Time', 
      width: 155,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="create_time" text={params.row.create_time || ""} amountOfWords={2} />
      }
    },
    { 
      field: 'update_time', 
      headerName: 'Update Time', 
      width: 155,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="update_time" text={params.row.update_time || ""} amountOfWords={2} />
      }
    },
    { 
      field: 'restrict_mac', 
      headerName: 'Restrict MAC', 
      width: 80,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="restrict_mac" text={params.row.restrict_mac || ""} amountOfWords={2} />
      }
    },
    { 
      field: 'dyn_vlan', 
      headerName: 'Dynamic Vlan', 
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        return <Readmore id="dyn_vlan" text={params.row.dyn_vlan || ""} amountOfWords={4} />
      }
    }
  ];

  //Plan
  const loadPlans = async () => {
    const req = {
        "noPagination": true,
        "noUserPlan": false,
        "onlyUserPlans": true
    }
    let res = await planQueryAllDB(req);
    if (res) {
        const options = formatToOptions(res.list, { valueColumn: "planId", nameColumn: "planName", isIdWithNameLabel: true });
        setSelectPlanState({
            options: options,
            isLoading: false,
            selected: (options && options[0])
        });
    } else {
        setSelectPlanState({
            options: [],
            isLoading: false,
            selected: null
        });
    }
  }
  const handlePlanSelectChange = (selectedOption) => {
    if (selectedOption) {
        setSelectPlanState((prev) => ({
          ...prev,
          selected: selectedOption
        }));
    }
  };

  return (
    <>
      <DefaultLayout>
        <div className="px-2" >
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3" >
            <div>
              <h1 className="text-title-lg font-bold" > Accounts Management </h1>
            </div>
            <div>
              <Link href={"accounts/add"}>
                <button 
                  className="bg-blue-600 hover:bg-blue-900 text-sm text-white rounded-md px-3 py-1" 
                > Add New +  </button>
              </Link>
            </div>
          </div>
          <div className="flex flex-row items-center justify-end pb-3" >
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
          </div>
        </div>
        <div className="px-2" >
          <DataTable
            columns={columns}
            getRowId={(r) => r.userid}
            {...pageState}
          />
        </div>
      </DefaultLayout>
    </>
  )
}