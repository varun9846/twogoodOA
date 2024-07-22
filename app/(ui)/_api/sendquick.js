import request from './request';

export const sendsms = async (reqData) => {

    console.log("SMS----");

    let res = await request({
        url: '/api/sendquick/sendsms',
        method: "post",
        data: { 
            ...reqData,
            data: null
        }
    });
    console.log("SMS----Res ", res, res.data);

    if (res && res.data) {
        return res.data;
    }
    return null;
    
}