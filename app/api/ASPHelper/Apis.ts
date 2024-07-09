// @ts-nocheck
import prisma from "@/prisma/client";
import instance from "@/util/axiosInstance";

const ASP_URL = process.env.API_URL;
const OmantelToken = process.env.SITE_TOKEN_OMANTEL;

// Api
export async function getToken() {
  
  try {
    
    let tokenValue = null;
    await instance
    .post(
      `${process.env.API_URL}/auth/token?orgId=${process.env.ASP_API_ORGID}&userId=${process.env.ASP_API_USERNAME}&password=${process.env.ASP_API_PASSWORD}`
    )
    .then((res) => {
      const { token, expires_in } = res.data;
      tokenValue = token;
    });
    return tokenValue;

  } catch (error) {
    console.log("Failed to create ASP token", error);
    return null
  } finally {
    await prisma.$disconnect();
  }

}

export async function getReportByOS(params: any) {

    try {  
      let tokenValue = await getToken();
      let report = null;
      await instance
      .get(
        `${ASP_URL}/sites/${OmantelToken}/reports/os`,
        {
          params: params,
          headers: {
            Authorization: tokenValue,
            "Content-Type": "application/json;charset=utf-8",
          }
        }
      )
      .then((res) => {
        report = res.data.data.os.series[0].data;
      });  
      return report;
    } catch (error) {
      console.log("Failed to get data ",error);
      return null
    }

}

export async function getTopSites(params: any) {

  try {  
    let tokenValue = await getToken();
    let report = null;
    await instance
    .get(
      `${ASP_URL}/sites/${OmantelToken}/reports/topsite`,
      {
        params: params,
        headers: {
          Authorization: tokenValue,
          "Content-Type": "application/json;charset=utf-8",
        }
      }
    )
    .then((res) => {
      report = res.data.data.topsite;
    });
    return report;
  } catch (error) {
    console.log("Failed to get data",error);
    return null
  }

}

export async function getDurationUsage(params: any) {

  try {  
    let tokenValue = await getToken();
    let report = null;
    await instance
    .get(
      `${ASP_URL}/sites/${OmantelToken}/reports/durationusage`,
      {
        params: params,
        headers: {
          Authorization: tokenValue,
          "Content-Type": "application/json;charset=utf-8",
        }
      }
    )
    .then((res) => {
      report = res.data.data;
    });
    return report;
  } catch (error) {
    console.log("Failed to get data",error);
    return null
  }

}

export async function getSessionSummary(params: any) {

  try {  
    let tokenValue = await getToken();
    let report = null;
    await instance
    .get(
      `${ASP_URL}/sites/${OmantelToken}/reports/sessionsummary`,
      {
        params: params,
        headers: {
          Authorization: tokenValue,
          "Content-Type": "application/json;charset=utf-8",
        }
      }
    )
    .then((res) => {
      report = res.data.data;
    });
    return report;
  } catch (error) {
    console.log("Failed to get data",error);
    return null
  }

}

export async function getSessions(params: any, siteToken) {

  try {  
    let tokenValue = await getToken();
    let report = null;
    await instance
    .get(
      `${ASP_URL}/sites/${siteToken}/sessions`,
      {
        params: params,
        headers: {
          Authorization: tokenValue,
          "Content-Type": "application/json;charset=utf-8",
        }
      }
    )
    .then((res) => {
      report = res.data;
    });
    return report;
  } catch (error) {
    console.log("Failed to get data",error);
    return null
  }

}