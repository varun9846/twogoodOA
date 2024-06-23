import request from './request';
import { ASPBaseURL } from './config';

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

export const fetchTopSites = async () => {

    let res = await request({
        url: 'api/reports/asp/topSites',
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
        url: 'api/reports/asp/devicesByOS',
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
        url: 'api/reports/asp/durationUsage',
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
        url: 'api/reports/asp/sessionSummary',
        method: "post"
    });
    if (res && res.data) {
        const data = res.data;
        return data;
    }
    return [];

}