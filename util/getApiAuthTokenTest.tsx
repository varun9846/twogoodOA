// @ts-nocheck
"use client";
import React from 'react'
import TokenContext from "@/app/state-management/contexts/tokenContext";
import axios from "axios";
import { useContext } from "react";
const https = require("https");
// const { CronJob } = require("cron");
// import instance from '../util/axiosInstance'

const instance = axios.create({
  httpsAgent: new https.Agent({
    rejectUnauthorized: false,
  }),
});

let apiToken = {};
    let expiresIn;

    const antlabsFetch =  instance
      .post(
        `https://212.72.29.76:8443/apis/v2/auth/token?orgId=Omantel&userId=apiadmin&password=Apiadmin123`
      )
      .then((res) => {
        const { token, expires_in } = res.data;
        apiToken = token;
        expiresIn = expires_in;
        let payload = {
          token: apiToken,
          expiresIn: expires_in,
        };
        console.log(payload)
        // dispatch({ type: "ADD", value: payload });
      });

const getApiAuthToken  = () => {
  return (
    null
  )
}

export default getApiAuthToken 
