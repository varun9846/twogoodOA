import request from './request';

export const getPreviewPage = async (reqData, previewPage) => {
    const  CP_SERVER_URL  = process.env.NEXT_PUBLIC_CP_SERVER_URL;
    let res = await request({
        // url: 'http://localhost:3001/'+previewPage,
        url: `${CP_SERVER_URL}`+previewPage,
        method: "post",
        data: {
            ...reqData
        }
    });

    return res;
}


export const createCP = async (reqData) => {

    let res = await request({
        url: '/api/cp/create',
        method: "post",
        data: {
            ...reqData
        }
    });

    return res;
}

export const queryAll = async (reqData) => {

    let res = await request({
        url: '/api/cp/queryAll',
        method: "post",
        data: {
            ...reqData
        }
    });

    return res;
}

export const updateConfig = async (reqData) => {

    let res = await request({
        url: '/api/cp/updateConfig',
        method: "post",
        data: {
            ...reqData
        }
    });

    return res;
}

export const findOne = async (reqData) => {

    let res = await request({
        url: '/api/cp/findOne',
        method: "post",
        data: {
            ...reqData
        }
    });

    return res;
}

export const generateThumbnailAndStore = async (reqData) => {

    let res = await request({
        url: '/api/cp/generateThumbnailAndStore',
        method: "post",
        data: {
            ...reqData
        }
    });

    return res;
}