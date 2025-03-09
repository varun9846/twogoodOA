"use client";
import React, { useEffect, useState } from "react";
import { Box, ListItem, ListItemButton, ListItemText, Paper, TextField, Typography } from "@mui/material";
import { LoadingButton } from '@mui/lab';
import { Icon } from "@iconify/react/dist/iconify.js";
import GetAccount from "@/app/api/(controller)/vsg/Types/GetAccountType";
import accountParser from "../accountParser";

interface props {
  data: GetAccount
}

const Form: React.FC<props> = ({
  data
}) => {
  const desParsed = JSON.parse(data.description);
  
  

  return (
        <>
        {!data && (
          <div className="h-screen flex flex-1 items-center justify-center" >
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-solid border-white border-t-transparent"></div>
          </div>
        )}
        {data && (
          <>
          
            <div className="grid grid-cols-1 gap-1 md:grid-cols-2" >
                
                <TextField
                    label="Login count"
                    fullWidth
                    variant="filled"
                    size={"small"}
                    value={data.login_count}
                    disabled
                />

                <TextField
                    label="Plan name"
                    fullWidth
                    variant="filled"
                    size={"small"}
                    value={data.plan_name}
                    disabled
                />

                <TextField
                    label="CreatedOn"
                    fullWidth
                    variant="filled"
                    size={"small"}
                    value={data.create_time}
                    disabled
                />

                <TextField
                    label="CreatedBy"
                    fullWidth
                    variant="filled"
                    size={"small"}
                    value={data.creator}
                    disabled
                />

                <TextField
                    label="Client-MAC"
                    fullWidth
                    variant="filled"
                    size={"small"}
                    value={data.client_mac}
                    disabled
                />

                <TextField
                    label="User ID"
                    fullWidth
                    variant="filled"
                    size={"small"}
                    value={data.userid}
                    disabled
                />

                <TextField
                    label="Password"
                    fullWidth
                    variant="filled"
                    size={"small"}
                    disabled
                    value={desParsed.password}
                />

                <TextField
                    label="Sharing max"
                    type="number"
                    fullWidth
                    variant="filled"
                    size={"small"}
                    value={data.sharing_max}
                    disabled
                />

                <TextField
                    label="Contact +968"
                    fullWidth
                    variant="filled"
                    size={"small"}
                    value={desParsed.phone}
                    disabled
                />


            </div>
            <div className="mt-1" >
                <TextField
                    label="Description"
                    fullWidth
                    variant="filled"
                    size={"small"}
                    multiline
                    rows={4}
                    value={desParsed.description}
                    disabled
                />
            </div>
          </>
        )}
        </>
  );
};

export default Form;


const MACList = () => {
  let d = null;
  for(let i=1; i=5; i++) {
   d += <div>Hello</div>;       
  }
  return (
    <div className="flex flex-row overflow-hidden">
      {
        d
      }
    </div>
  );
}