import { redirect } from 'next/navigation'
import request from './request.js';
import responseHandler from "./ResponseHandlers/AppResponseHandler";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";

export const login = async (reqBody: any) => {
    const res = await request({
        url: `api/authenticate`,
        method: "POST",
        data: reqBody
    });

    console.log("This is body", res);
    try {

        if (!res || res == undefined || res == null || res == "") {
            throw Error("No Response");
        }

        const { message, error, statusCode, data } = res;    
        if (error) {
            ShowToast("error", message);
            return null;
        }

        ShowToast('success', "Logged IN");
        redirect("/");
        return data;

    } catch (error) {
        ShowToast("error", "Invalid Credentials");
    }

    return null;
}