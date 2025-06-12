import request from './request';
import ShowToast from '@/app/core/components/ToastProvider/ShowToast';

export const sitesQueryAll = async (reqData) => {

    let res = await request({
        url: '/api/sites/queryAll',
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

export const sitesQueryForSiteSelector = async (reqData) => {

    let res = await request({
        url: '/api/sites/queryForSiteSelector',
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

export const createSite = async (reqData) => {

    let res = await request({
        url: '/api/sites/create',
        method: "post",
        data: { 
            ...reqData
        }
    });

    if (res && res.data) {
        ShowToast("success", "Saved");
        return res.data;
    }
    return null;
    
}

export const updateSite = async (reqData) => {

    let res = await request({
        url: '/api/sites/update',
        method: "post",
        data: { 
            ...reqData
        }
    });

    if (res && res.data) {
        ShowToast("success", "Saved");
        return res.data;
    }
    return null;
    
}