import request from './request';
import { token, baseURL } from './config';
import ShowToast from '@/app/core/components/ToastProvider/ShowToast';


export const userQueryAll = async (reqData) => {

    let res = await request({
        url: '/api/users/queryAll',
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

export const userFindOne = async (reqData) => {

    let res = await request({
        url: '/api/users/findOne',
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

export const createUser = async (reqData) => {

    let res = await request({
        url: '/api/users/create',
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

export const updateUser = async (reqData) => {

    let res = await request({
        url: '/api/users/update',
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