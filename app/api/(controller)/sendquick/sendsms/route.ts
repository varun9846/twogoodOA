import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SMSSchema, UserCreateSchema, UserCreateType } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import { HttpStatusCode } from "axios";
import { StopError } from "@/app/core/utils/utils";
import sendSMS from "@/app/api/sendQuick/sms/sendSMS";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    // logIncomingRequests(request);
    const response = new ResponseDTO();
    try {
        // await connectMysql();

        const requestBody = SMSSchema.parse(await request.json());
        const { 
            tar_num,
            tar_msg
        } = requestBody;

        const res = await sendSMS(tar_num.replace("+", ""), tar_msg);
        if (res && res.data) {
            response.setData(res.data);
        } else {
            throw new StopError("Failed to send sms");
        }

    } catch (error) {
        response.handleError(error, request);
    }
    return NextResponse.json(response, { status: response.statusCode });    
    
}