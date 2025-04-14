import request from './request';
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";

export const queryAll = async (reqData) => {

    let res = await request({
        url: '/api/exports/queryAll',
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

export const startSessionsExport = async (reqData) => {

    let res = await request({
        url: '/api/exports/session/start',
        method: "post",
        data: {
            ...reqData
        }
    });

    if (res && !res.error && res.data ) {
        ShowToast("success", "Exporting in background.");
        return res.data;
    } else {
        ShowToast("error", "Export failed (" + res?.message+")");
    }
    return null;

}