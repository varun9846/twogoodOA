"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from '@iconify/react';
import { useSession } from "next-auth/react";
import { Alert, Button, Divider, Drawer, ListItemIcon, ListItemText, Menu, MenuItem, MenuList, Paper, Typography } from "@mui/material";
import Link from "next/link";
import Form from "./form";
import UpdatePasswordForm from "./update/password/form";
import {  getOneById, removeAccount } from "@/app/(ui)/_api/accounts";
import { LoadingButton } from "@mui/lab";
import { useRouter, useSearchParams } from "next/navigation";
import GetAccount from "@/app/api/(controller)/vsg/Types/GetAccountType";
import ActiveSessionList from "../../sessions/active/list/page";
import accountParser from "../accountParser";
import { sendsms } from "@/app/(ui)/_api/sendquick";
import { confirmAlert } from "react-confirm-alert";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import page from "@/app/(ui)/users/page";

export default function Page() {
  
  const router = useRouter();

  const searchParams  = useSearchParams();
  const session = useSession();  
  
  const [loading, setLoading] = useState(true);
  let refreshActiveSessionList = () => {};

  const [pageState, setPageState] = useState({
    data: null, 
    isLoading: true,
    userId: searchParams.get("userId") || null,
    code: searchParams.get("code") || null,
    vlanId: searchParams.get("vlanId") || null,
    isUpdatePassword: false
  });

  const [sessionCount, setsessionCount] = useState(null);
  const [org, setOrg] = useState(null);

  useEffect(() => {
    if (session && session.data && session.data.user.organization) {
      setOrg(session.data.user.organization);
    }
  }, [session]);  

  useEffect(() => {
    if (pageState.userId || pageState.code) loadData(pageState.userId, pageState.code);
  }, [pageState.userId, pageState.code]);

  const loadData = async (userId, code) => {
    setPageState(old => ({ 
      ...old, 
      isLoading: true 
    }))
    let data = await getOneById({
      id: userId,
      code: code,
      vlanId: pageState.vlanId
    });
    
    if (data && data.result == "ok") {
      let userData: GetAccount = data;
      if (userData) {
        try {
          let d = accountParser(userData);
          if (d) {
            userData = d as GetAccount;
          }
        } catch (error) {
          console.log(error);
        }
      }

      setPageState(old => ({ 
        ...old, 
        isLoading: false,
        data: userData
      }));

    } else {
      setPageState(old => ({ 
        ...old, 
        isLoading: true,
        data: null
      }));
    }
  }

  const changePassword = async () => {
    setPageState((prev) => ({ ...prev, isUpdatePassword: true }));
  }

  const refreshData = () => { 
    if (pageState.userId || pageState.code) loadData(pageState.userId, pageState.code);
    if (refreshActiveSessionList) refreshActiveSessionList();
  }

  const resendCredentialsSMS = async () => {
    const user = pageState.data as GetAccount;
    if ((org && org.length > 0) && (user.phone && user.phone.length > 0)) {
      ShowToast("info", `Sending Credentials SMS to ${user.phone}`);
      const smsReq = {
        "tar_num": user.phone,
        "tar_msg": `Welcome To ${org || ""} Your WiFi User Id is ${user.userid || user.code} and Password is ${user.password}.`
      };
      const res = await sendsms(smsReq);
      if (res) {
        confirmAlert({
            message: 'SMS Sent',
            buttons: [
              {
                label: 'OK',
                onClick: async () => {
                  
                }
              }
            ]
        });
      };
    } else {
      confirmAlert({
          message: 'Failed to send SMS, No Organization name found or Phone number not available.',
          buttons: [
            {
              label: 'OK',
              onClick: async () => {
                
              }
            }
          ]
      });
    }
  }

  const deleteAccount = async () => {

    const user = pageState.data as GetAccount;

    const DoDelete = async () => {
      setPageState(old => ({ 
        ...old, 
        isLoading: true 
      }));
      let reqData = {
        userid: user.userid || user.code,
        vlanId: pageState.vlanId
      };

      let data = await removeAccount(reqData);
      setPageState(old => ({ 
        ...old, 
        isLoading: false 
      }));

      if (data) {
        confirmAlert({
            message: 'Account Deleted.',
            buttons: [
              {
                label: 'OK, Go Back.',
                onClick: async () => {
                  router.replace("/wifi/accounts");
                }
              }
            ]
        });
      };  
    }

    confirmAlert({
      message: `Are you sure want to Delete " ${user.userid || user.code} " Account?`,
      buttons: [
        {
          label: 'Delete',
          onClick: async () => {
            DoDelete();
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

  return (
    <>
      <DefaultLayout>
        <div className="px-2" >
          <Breadcrumb />
          {
            (pageState.isLoading || !pageState.data) && (
              <div className="h-screen flex flex-1 items-center justify-center" >
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-solid border-white border-t-transparent"></div>
              </div>
            )
          }
          {
            !pageState.isLoading && pageState.userId && pageState.data && (
              <>
                <Paper className="flex flex-col items-center justify-between md:flex-row md:pl-2" >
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
                  <div className="flex flex-row" >
                    <OptionsMenu 
                      sessionCount={sessionCount}
                      onPassChangeClick={changePassword} 
                      onSendCredentialsClick={resendCredentialsSMS}
                      onRemoveAccountClick={deleteAccount}
                    />
                    {/* {
                      (!sessionData || sessionData.isLoading || !sessionData.count) && (
                        <div className="h-3 w-3 animate-spin rounded-full border-4 border-solid border-white border-t-transparent md:mr-5"></div>
                      )
                    }
                    {
                      (sessionData && !sessionData.isLoading && sessionData.count == 0) && (
                        <div className="flex flex-row gap-2 md:mr-2" >
                          <LoadingButton
                                    loading={pageState.isLoading}
                                    disabled={pageState.isLoading}
                                    variant="text"
                                    color="error"
                                    startIcon={<Icon icon="ic:baseline-delete" />}
                                    size="small"
                          >
                              Delete Account
                          </LoadingButton>
                          <LoadingButton
                                    loading={pageState.isLoading}
                                    disabled={pageState.isLoading}
                                    variant="text"
                                    color="warning"
                                    startIcon={<Icon icon="carbon:wifi-secure" />}
                                    size="small"
                          >
                              Change Password
                          </LoadingButton>
                        </div>                      
                      )
                    }
                    {
                      (sessionData && !sessionData.isLoading && sessionData.count > 0) && (
                        <Alert severity="warning"> Loggout of all Sessions to use features. </Alert>
                      )
                    } */}
                  </div>
                </Paper>
                <div className="grid grid-cols-1 gap-2 mt-2 md:grid-cols-2" >
                  <div className="flex flex-col justify-start">
                    <Typography variant="caption" >
                      Account
                    </Typography>
                    <Form data={pageState.data} />
                  </div>
                  <div className="overflow-hidden" >
                    <Typography variant="caption" >
                      Sessions
                    </Typography>
                    <ActiveSessionList
                      userId={pageState.userId}
                      vlanId={pageState.vlanId}
                      refresh={(refresh) => {refreshActiveSessionList = refresh}}
                      sessionData={(count) => { setsessionCount(count) }}
                    />
                  </div>
                </div>
              </>
            )
          }
          <Drawer 
            anchor="right" 
            open={pageState.isUpdatePassword}
          >
            <UpdatePasswordForm
              onCancel={() => {
                refreshData();
                setPageState((prev) => ({ ...prev, isUpdatePassword: false }));
              }}
              userData={{...pageState.data, vlanId: pageState.vlanId}}
            />
          </Drawer>
        </div>
      </DefaultLayout>
    </>
  )
  
}

const OptionsMenu = ({ 
  sessionCount,
  onPassChangeClick = () => {},
  onSendCredentialsClick = () => {},
  onRemoveAccountClick = () => {}
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      <Button
        id="demo-positioned-button"
        aria-controls={open ? 'demo-positioned-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        endIcon={
          <Icon icon="line-md:menu" />
        }
      >
        Menu
      </Button>
      <Menu
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        className="w-180"
      >
        <MenuList>
          <MenuItem onClick={() => { handleClose(); onSendCredentialsClick(); }}>
              <ListItemIcon>
                <Icon icon="fa6-solid:comment-sms" fontSize={20} />
              </ListItemIcon>
              <ListItemText  >
                <Typography variant="body2" >
                  Resend Credentials
                </Typography>
              </ListItemText>
          </MenuItem>
          <MenuItem disabled={ (sessionCount > 0 || sessionCount == null) } onClick={() => { handleClose(); onPassChangeClick(); }}>
            <ListItemIcon>
              <Icon icon="carbon:wifi-secure" fontSize={20} />
            </ListItemIcon>
            <ListItemText  >
              <Typography variant="body2" >
                Change Password
              </Typography>
            </ListItemText>
          </MenuItem>
          <MenuItem disabled={ (sessionCount > 0 || sessionCount == null) } onClick={() => { handleClose(); onRemoveAccountClick() }}>
            <ListItemIcon>
              <Icon icon="ic:baseline-delete" fontSize={20} />
            </ListItemIcon>
            <ListItemText  >
              <Typography variant="body2" >
                Delete Account
              </Typography>
            </ListItemText>
          </MenuItem>
        </MenuList>

      </Menu>
    </div>
  );
}