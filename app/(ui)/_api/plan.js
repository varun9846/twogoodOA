import request from './request';
import { token, baseURL } from './config';
import ShowToast from '@/app/core/components/ToastProvider/ShowToast';


export const planQueryAllDB = async (reqData) => {

    let res = await request({
        url: '/api/plan/queryAll',
        method: "post",
        data: { 
            ...reqData,
            data: null
        }
    });

    if (res && res.data) {
        return res.data;
    }
    return null;
    
}

export const planQueryAll = async (reqData) => {

    let res = await request({
        url: '/api/vsg/plan/queryAll',
        method: "post",
        data: { 
            ...reqData,
            data: null
        }
    });

    if (res && res.data) {
        return res.data;
    }
    return null;
    
}

export const syncPlans = async (reqData) => {

    let res = await request({
        url: '/api/vsg/plan/sync',
        method: "post",
        data: reqData
    });

    if (res && !res.error) {
        ShowToast("success", "Synced Successfully");
        return true;
    }
    return null;
    
}