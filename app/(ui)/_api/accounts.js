import request from './request';
import ShowToast from '@/app/core/components/ToastProvider/ShowToast';


export const getOneById = async (reqData) => {

    let res = await request({
        url: '/api/vsg/accounts/getOneById',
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

export const queryAll = async (reqData) => {

    let res = await request({
        url: '/api/vsg/accounts/queryAll',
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

export const createAccount = async (reqData) => {

    //&type=userid&userid=userIdTestAc1&password=password123&count=1&description=description&enabled=yes&sharing_max=1&add_transaction=no&billing_id&plan_name=MOH_Unlimited
    
    let jDesc = {

        phone: "+968"+reqData.phone,
        description: reqData.description || "",
        password: reqData.password

    };

    let modifiedReq = {
        creator: "NoCreator",
        type: "userid",
        userid: "",
        password: "",
        count: "1",
        enabled: "yes",
        sharing_max: "1",
        add_transaction: "no",
        plan_name: "NoPlanSelected",

        ...reqData,
        description: JSON.stringify(jDesc),
    }

    let res = await request({
        url: '/api/vsg/accounts/create',
        method: "post",
        data: { 
            ...modifiedReq
        }
    });

    if (res && res.data) {
        ShowToast("success", "Saved");
        return res.data;
    }
    return null;
    
}

export const updateAccount = async (reqData) => {
    
    let jDesc = {

        phone: reqData.phone,
        description: reqData.description || "",
        password: reqData.password

    };

    let modifiedReq = {
        ...reqData,
        description: JSON.stringify(jDesc),
    }

    let res = await request({
        url: '/api/vsg/accounts/update',
        method: "post",
        data: { 
            ...modifiedReq
        }
    });

    if (res && res.data) {
        ShowToast("success", "Saved");
        return res.data;
    }
    return null;
    
}

export const removeAccount = async (reqData) => {


    let modifiedReq = {
        ...reqData
    }

    let res = await request({
        url: '/api/vsg/accounts/delete',
        method: "post",
        data: { 
            ...modifiedReq
        }
    });

    if (res && res.data) {
        ShowToast("success", "Deleted the Account(s)");
        return res.data;
    }
    return null;
    
}