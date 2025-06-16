"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AccountPasswordChangeSchema, AccountPasswordChangeType } from "@/app/core/models/schemas";
import { Paper, TextField, Typography } from "@mui/material";
import { LoadingButton } from '@mui/lab';
import { Icon } from "@iconify/react/dist/iconify.js";
import { useSession } from "next-auth/react";
import { updateAccount } from "@/app/(ui)/_api/accounts";
import { confirmAlert } from "react-confirm-alert";
import { sendsms } from "@/app/(ui)/_api/sendquick";
import GetAccount from "@/app/api/(controller)/vsg/Types/GetAccountType";

interface props {
  userData: GetAccount,
  onCancel: () => void
}

const Form: React.FC<props> = ({ onCancel, userData }) => {

  const [isSubmitting, setIsSubmmitting] = useState(false);
  
  const session = useSession();
  const [userName, setUserName] = useState(null);
  const [org, setOrg] = useState(null);

  useEffect(() => {
    if (session && session.data && session.data.user.name && session.data.user.organization) {
      setUserName(session.data.user.name);
      setOrg(session.data.user.organization);
    }
  }, [session]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<AccountPasswordChangeType>({
    resolver: zodResolver(AccountPasswordChangeSchema),
    defaultValues: {
        password: ""
    }
  });


  const smsSend = async (formData) => {
    setIsSubmmitting(true);
    if ((org && org.length > 0) && (formData.phone && formData.phone > 0)) {
      const smsReq = {
        "tar_num": formData.phone,
        "tar_msg": `Welcome To ${org || ""} Your WiFi Password for User Id ${formData.userid || formData.code} has been updated new Password is ${formData.password}`
      };
      const res = await sendsms(smsReq);
      setIsSubmmitting(false);
      if (res) {
        confirmAlert({
            message: 'SMS Sent',
            buttons: [
              {
                label: 'OK',
                onClick: async () => {
                  onCancel();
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
                onCancel();
              }
            }
          ]
      });
    }
    setIsSubmmitting(false);
  }

  const submitData = async (d) => {

    setIsSubmmitting(true);
    if (userName !== null && userName !== "" && userName.length > 0) {

      let reqData = {
        ...d,
        userid: userData.userid,
        code: userData.code,
        phone: userData.phone || "",
        description: userData.description || "",
        creator: userName,
        vlanId: userData.vlanId
      };

      let data = await updateAccount(reqData);
      if (data) {

        confirmAlert({
            message: 'Password updated',
            buttons: [
              {
                label: 'Send SMS',
                onClick: async () => {
                  await smsSend(reqData);
                }
              },
              {
                label: "Don't Send SMS",
                onClick: async () => {
                  onCancel();
                }
              }
            ]
        });

      }

    } else {
      alert("Authentication Failure, Try after Relogin. try CTRL+SHIFT+R.");
    }
    setIsSubmmitting(false);

  }

  const proccess = async (data: AccountPasswordChangeType) => {    
    submitData(data);
  };

  return (
        <form className="flex flex-1 flex-col justify-center" onSubmit={handleSubmit(proccess)}>
            <Paper className="p-2" >
                <Typography>
                    Password Change Form
                </Typography>
            </Paper>
            <div className="flex flex-1 flex-col p-2" >
                <div>
                  <Typography
                    variant="caption"
                  >
                    Enter new password for { userData && ( (userData.userid && (`User ${userData.userid}`)) || (userData.code && (`Access code ${userData.code}`))  ) } to change
                  </Typography>
                </div>
                <div className="grid grid-cols-1 mt-2" >
                    
                    <TextField
                        label="Password"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("password")}
                        error={!!errors.password}
                        helperText={errors.password?.message}
                    />

                </div>
            </div>
            <Paper className="flex flex-row gap-2 justify-end p-2" >
              <LoadingButton
                  color="warning"
                  type="button"
                  loading={isSubmitting}
                  variant="text"
                  size="small"
                  onClick={onCancel}
                  disabled={isSubmitting}
                  startIcon={<Icon icon="line-md:menu-to-close-alt-transition" width={15} height={15}  />}
                  fullWidth
              >
                  Cancel
              </LoadingButton>
              <LoadingButton
                  type="submit"
                  loading={isSubmitting}
                  disabled={(isSubmitting || (!userName))}
                  variant="contained"
                  size="small"
                  startIcon={<Icon icon="line-md:upload-loop" />}
                  fullWidth
              >
                  Submit
              </LoadingButton>
            </Paper>
        </form>
  );
};

export default Form;