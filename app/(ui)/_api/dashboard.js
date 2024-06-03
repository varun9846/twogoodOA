import request from './request';
import { token, baseURL } from './config';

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
    if (res && res.data) {
        const data = res.data;
        return data;
    }
    return [];

}