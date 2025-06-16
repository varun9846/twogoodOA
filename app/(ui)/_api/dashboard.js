import request from './request';
import { ASPBaseURL } from './config';
import axios from "axios";

// let token = null;

// export const getToken = async () => {
//     let res = await request({
//         url: `${ASPBaseURL}/auth/token?orgId=Omantel&userId=apiadmin&password=Apiadmin123`,
//         method: "GET"
//     });
    
//     if (res && res.data) {
//         const { token, expires_in } = res.data;
//         return token;
//     }
//     return null;
// }

export const fetchTopSites = async (reqData) => {

    let res = await request({
        url: 'api/reports/asp/topSites',
        method: "post",
        data: reqData
    });

  if (res && res.data) {
    const data = res.data;
    return data;
  }
  return [];
}

export const fetchDevicesByOS = async (reqData) => {

    let res = await request({
        url: 'api/reports/asp/devicesByOS',
        method: "post",
        data: reqData
    });

    if (res && res.data) {
        const data = res.data;
        return data;
    }

    return [];
}

export const fetchDurationUsage = async (reqData) => {

    let res = await request({
        url: 'api/reports/asp/durationUsage',
        method: "post",
        data: reqData
    });

    if (res && res.data) {
        const data = res.data;
        return data;
    }
    return [];

}

export const fetchSessionSummary = async (reqData) => {

    let res = await request({
        url: 'api/reports/asp/sessionSummary',
        method: "post",
        data: reqData
    });
    if (res && res.data) {
        const data = res.data;
        return data;
    }
    return [];

}

export const AuthSrvReports = async (reportType) => {
    try {
        const response = await axios.post("http://localhost:8080/reports/otp-report", 
            { reportType }, 
            { headers: { "Content-Type": "application/json" } }
        );
        
        //console.log("✅ API Response:", response.data); // Debugging log
        return response.data;
    } catch (error) {
        console.error("❌ API Error:", error.response ? error.response.data : error.message);
        throw new Error("Failed to fetch data");
    }
}