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