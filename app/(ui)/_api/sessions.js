import ShowToast from '@/app/core/components/ToastProvider/ShowToast';
import request from './request';

export const queryAll = async (reqData) => {

    let res = await request({
        url: '/api/asp/sessions/queryAll',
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

export const queryActive = async (reqData) => {

    let res = await request({
        url: '/api/vsg/session/queryActive',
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

export const logoutSession = async (mac, vlanId) => {

    if (!mac) {
        ShowToast("warning", "MAC is missing");
    }

    let res = await request({
        url: '/api/vsg/session/logout',
        method: "post",
        data: { 
            client_mac: mac,
            vlanId,
            data: null
        }
    });

    if (res && res.data) {
        return res.data;
    }
    return null;
    
}