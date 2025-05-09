import request from './request';

export const getPreviewPage = async (reqData) => {

    let res = await request({
        url: 'http://localhost:3001/portal',
        method: "post",
        data: {
            ...reqData
        }
    });

    return res;
}