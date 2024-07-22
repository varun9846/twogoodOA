import {url, credentials} from "./core";
import axios from "axios";
const https = require("https");

const instance = axios.create({
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    httpsAgent: new https.Agent({
      rejectUnauthorized: false,
    }),
  });

export default async function sendSMS(tar_num, tar_msg) {

    // reqData to be sent in x-www-form-urlencoded format
    const reqData = new URLSearchParams();
    reqData.append('username', credentials.username);
    reqData.append('password', credentials.password);
    reqData.append('tar_num', tar_num);
    reqData.append('tar_msg', tar_msg);
    reqData.append('client_ip', '');
    reqData.append('client_mac', '');
    reqData.append('vlan_id', '');

    try {  
      let res = await instance.request({
        url: url+`/antlabs/sendsms.php`,
        method: "POST",
        data: reqData
      });
      return res;
    } catch (error) {
      console.log("Failed to sentsms",error.message);
      return null
    }
  
  }