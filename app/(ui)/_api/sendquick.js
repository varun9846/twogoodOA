import request from './request';

export const sendsms = async (reqData) => {
    
    let res = await request({
        url: '/api/sendquick/sendsms',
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