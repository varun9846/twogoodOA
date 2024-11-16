import axios from "axios";
import { keyValueToUrlParams } from "@/app/core/utils/utils";
import ListOfAPI from "./VSGApis";
const https = require("https");

//List Of VSG's
const OmantelSite1 = {
    name: "Omantel Site 1",
    url: "https://212.72.29.66",
    password: "admin"
}

const VSGList = {
    "OmantelSite1": OmantelSite1
}

const getVSGConfig = () => {
    return VSGList.OmantelSite1;
}

export async function callVSG(api, reqData: any = {}) {      
    try {

      if (api == ListOfAPI.account_get_all && (!reqData || !reqData.plan_name || reqData.plan_name == "" || reqData.plan_name.length == 0)) {
        throw new Error("account_get_all restricted without Plan name");
      }

      const vsgConfig = getVSGConfig();

      const name = vsgConfig.name;
      const baseUrl = vsgConfig.url;
      const password = vsgConfig.password;
      
      // Use a one-liner with built-in methods
      const filteredRequestData = Object.fromEntries(
        Object.entries(reqData).filter(([_, value]) => value != null && value !== '')
      );
      let params = keyValueToUrlParams(filteredRequestData);

      //https://212.72.29.66/api/?op=account_get_all&api_password=admin
      let url = baseUrl+"/api/?op="+api+"&api_password="+password;
      if (params && params.length > 0) {
        url += "&"+params;
      }

      console.log("VSG-CALL:", {
        vsgName: name,
        api: url
      });

      const instance = axios.create({
        httpsAgent: new https.Agent({
          rejectUnauthorized: false,
        }),
      });

      let response = await instance.request({
        url: url,
        method: "get"
      });

      if (!(response.status >= 200 && response.status <= 299)) {
        throw new Error("VSG "+vsgConfig.name+" Error");
      }

      if (response && response.data) {
          return response.data;
      }
  
    } catch(e) {
      console.error(e);
    }
    return null
  }
