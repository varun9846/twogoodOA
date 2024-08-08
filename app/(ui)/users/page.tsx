"use client";
import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from '@iconify/react';
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef"
import { UserModel } from "@/app/core/models";
import { useSession } from "next-auth/react";
import { createUser, userQueryAll } from "@/app/(ui)/_api/users";
import { Drawer } from "@mui/material";
import Form from "./form/form";
import { GridRenderCellParams } from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";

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

const columns: GridColDef[] = [
  { 
    field: 'name', 
    headerName: 'Name', 
    width: 150
  },
  { 
    field: 'email', 
    headerName: 'Email', 
    width: 150 
  },
  { 
    field: 'role', 
    headerName: 'Role', 
    width: 150 
  },
  { 
    field: 'organization', 
    headerName: 'Organization', 
    width: 150 
  },
  { 
    field: 'valns', 
    headerName: 'Vlans', 
    width: 300,
    renderCell: (params: GridRenderCellParams) => {
      let vlans = "";
      let noOfVlans = 0;
      if (params && params.row && params.row.vlans && params.row.vlans.length > 0) {
        vlans = params.row.vlans.map(v => (v.vlan +" "+(v.vlanName || ""))).join(", ");
        noOfVlans = params.row.vlans.length;
      }
      return <Readmore id="vlans" text={((noOfVlans && ` (#${noOfVlans}) `) || "") + (vlans || "")} amountOfWords={5} />
    },
  },
  { 
    field: 'plans', 
    headerName: 'Plans', 
    width: 300,
    renderCell: (params: GridRenderCellParams) => {
      let plans = "";
      let noOfPlans = 0;
      if (params && params.row && params.row.plans && params.row.plans.length > 0) {
        plans = params.row.plans.map(v => (v.planId +" "+(v.planName || ""))).join(", ");
        noOfPlans = params.row.plans.length;
      }
      return <Readmore id="plans" text={((noOfPlans && ` (#${noOfPlans}) `) || "") + (plans || "")} amountOfWords={5} />
    },
  }
];

export default function page() {
  
  const session = useSession();
  
  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    total: 100,
    page: 0,
    pageSize: 10,
    keyword: "",
    isForm: false
  });

  const setIsForm = (f) => {
    setPageState(old => ({ 
      ...old, 
      isForm: f
    }));
  };

  useEffect(() => {
    loadData();
  }, [pageState.page, pageState.pageSize, pageState.keyword]);

  const loadData = async (req = pageState) => {
    setPageState(old => ({ 
      ...old, 
      isLoading: true 
    }))
    let data = await userQueryAll(req);
    if (data && data.list && data.total) {
      setPageState(old => ({ 
        ...old, 
        isLoading: false,
        data: data.list,
        total: data.total
      }));
    } else {
      setPageState(old => ({ 
        ...old, 
        isLoading: false
      }));
    }
  }

  const saveData = async (formData) => {
    setPageState(old => ({ 
      ...old, 
      isLoading: true 
    }))
    let data = await createUser(formData);
    if (data && data.id) {
      let newState = { 
        ...pageState,
        page: 0,
        keyword: "",
        isLoading: false,
        isForm: false
      }
      setPageState(newState);
      if (pageState.page == 0 || pageState.keyword == "") {
        loadData(newState);
      }
    } else {
      setPageState(old => ({ 
        ...old, 
        isLoading: false
      }));
    }
  }

  return (
    <>
      <DefaultLayout>
        <div className="px-2" >
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3" >
            <div>
              <h1 className="text-title-lg font-bold" > Users </h1>
            </div>
            <div>
              <button 
                className="bg-blue-600 hover:bg-blue-900 text-sm text-white rounded-md px-3 py-1" 
                onClick={() => { setIsForm(true); }}
              > Add New +  </button>
            </div>
          </div>
        </div>
        <div className="px-2" >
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
          />
        </div>

        <Drawer 
          anchor="right" 
          open={pageState.isForm}
        >
          <Form
            onCancel={() => {
              setIsForm(false);
            }}
            onSubmit={saveData}
          />
        </Drawer>

      </DefaultLayout>
    </>
  )
}