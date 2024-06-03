import request from './request';
import { token, baseURL } from './config';

export const userQueryAll = async (reqData) => {

    let res = await request({
        url: 'api/users/queryAll',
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