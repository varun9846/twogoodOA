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
    field: 'Sr', 
    headerName: '#', 
    width: 150
  },
  { 
    field: 'ownerName', 
    headerName: 'Owner Name', 
    width: 150 
  },
  { 
    field: 'user', 
    headerName: 'Vlan User', 
    width: 150
  },
  { 
    field: 'vlan', 
    headerName: 'Vlan', 
    width: 150 
  },
  { 
    field: 'vlanName', 
    headerName: 'Location Name', 
    width: 150 
  },
  { 
    field: 'description', 
    headerName: 'Location Desc', 
    width: 150
  },
  { 
    field: 'GPSCoordinates', 
    headerName: 'GPS Coordinates', 
    width: 150 
  },
  { 
    field: 'city',
    headerName: 'City',
    width: 150
  },
  { 
    field: 'locationType',
    headerName: 'Location Type',
    width: 150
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
    console.log({formData});
    setPageState(old => ({ 
      ...old, 
      isLoading: true 
    }))
    let data = await createUser(formData);
    console.log({data});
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
          <Breadcrumb pageName="Users" />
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