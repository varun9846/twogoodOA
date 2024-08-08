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
import { createAccount } from "@/app/(ui)/_api/accounts";
import { sendsms } from "@/app/(ui)/_api/sendquick";
import { LoadingButton } from "@mui/lab";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import { useRouter } from 'next/navigation';
import { confirmAlert } from "react-confirm-alert";
import { planQueryAllDB } from "@/app/(ui)/_api/plan";
import { formatToOptions } from "@/app/core/utils/utils";

export default function Page() {
  
  const router = useRouter();
  
  const [pageState, setPageState] = useState({
    isLoading: false,
  });

  const session = useSession();
  const [org, setOrg] = useState(null);

  useEffect(() => {
    console.log("Session: ", session);
    if (session && session.data && session.data.user.organization) {
      setOrg(session.data.user.organization);
    }
  }, [session]);

  const smsSend = async (formData) => {
    setPageState(old => ({ 
      ...old, 
      isLoading: true
    }));
    if (org && org.length > 0) {
      const smsReq = {
        "tar_num": "968"+formData.phone,
        "tar_msg": `Welcome To ${org || ""} WiFi User Id is ${formData.userid} Password is ${formData.password}`
      };
      const res = await sendsms(smsReq);
      setPageState(old => ({ 
        ...old, 
        isLoading: false
      }));
      if (res) {
        confirmAlert({
            message: 'SMS Sent, Click OK to go back.',
            buttons: [
              {
                label: 'OK',
                onClick: async () => {
                  router.back();
                }
              }
            ]
        });
      };
    } else {
      confirmAlert({
          message: 'Failed to send SMS, No Organization name found.',
          buttons: [
            {
              label: 'OK',
              onClick: async () => {
                router.back();
              }
            }
          ]
      });
    }
    
  }

  const saveData = async (formData) => {
    setPageState(old => ({ 
      ...old, 
      isLoading: true 
    }))
    let data = await createAccount(formData);
    if (data) {

      confirmAlert({
          message: 'User Created Successfully, if you want to send sms click on Yes. Click No to go back.',
          buttons: [
            {
              label: 'Yes',
              onClick: async () => {
                await smsSend(formData);
              }
            },
            {
              label: 'No',
              onClick: async () => {
                router.back();
              }
            }
          ]
      });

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
                <LoadingButton
                          loading={pageState.isLoading}
                          disabled={pageState.isLoading}
                          variant="text"
                          color="warning"
                          startIcon={<Icon icon="mdi:backburger" />}
                          size="small"
                >
                    Accounts
                </LoadingButton>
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