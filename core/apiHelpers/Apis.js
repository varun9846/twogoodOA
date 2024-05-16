import request from './request';

let token = null;

let baseURL = "https:/212.72.29.76:8443/apis/v2";

export const getToken = async () => {
    let res = await request({
        url: `${baseURL}/auth/token?orgId=Omantel&userId=apiadmin&password=Apiadmin123`,
        method: "GET"
    });
    
    if (res && res.data) {
        const { token, expires_in } = res.data;
        return token;
    }
    return null;
}

export const fetchTopSites = async () => {

    if (!token) {
        token = getToken();
    } 

    let res = await request({
        url: 'api/api-topsites',
        method: "post"
    });

    console.log("Response from Top Sites", res);

  if (res && res.data) {
    const data = res.data;
    return data;
  }
  return [];
}

export const fetchDevicesByOS = async () => {

    let res = await request({
        url: 'api/api-devices-by-os',
        method: "post"
    });

    console.log("Response from Devices by os", res);
    if (res && res.data) {
        const data = res.data;
        return data;
    }

  return [];
}

export const fetchDurationUsage = async () => {

    let res = await request({
        url: 'api/api-duration-usage',
        method: "post"
    });
    console.log("Response from duratoin usage", res);
    if (res && res.data) {
        const data = res.data;
        return data;
    }
    return [];

}

export const fetchSessionSummary = async () => {

    let res = await request({
        url: 'api/api-session-summary',
        method: "post"
    });
    console.log("Response from session summary", res);
    if (res && res.data) {
        const data = res.data;
        return data;
    }
    return [];

}