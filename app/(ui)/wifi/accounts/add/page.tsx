"use client";
import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from '@iconify/react';
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef"
import { UserModel } from "@/app/core/models";
import { useSession } from "next-auth/react";
import { Button, Drawer } from "@mui/material";
import { GridActionsCellItem, GridDeleteIcon, GridRenderCellParams, GridAlignment  } from "@mui/x-data-grid";
import Readmore from "@/app/core/components/Readmore";
import Link from "next/link";
import Form from "./form";

export default function Page() {
  
  //const session = useSession();
  
  const [pageState, setPageState] = useState({
    isLoading: false,
  });

  const saveData = async (formData) => {
    console.log({formData});
    setPageState(old => ({ 
      ...old, 
      isLoading: true 
    }))
    let data = await createVlan(formData);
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
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3" >
            <div>
              <Link href={"/wifi/accounts"}>
                <Button
                  variant="text"
                  color="warning"
                  startIcon={<Icon icon="mdi:backburger" />}
                  size="small"
                >  
                  Accounts
                </Button>
            </Link>   
            </div>
            <div>
              <h1 className="text-title-lg font-bold" > Accounts Form </h1>
            </div>
          </div>
        </div>
        <Form
            onCancel={() => {
            }}
            onSubmit={saveData}
          />

      </DefaultLayout>
    </>
  )
}