import request from './request';

export const queryAll = async (reqData) => {

    let res = await request({
        url: '/api/imageManager/queryAll',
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