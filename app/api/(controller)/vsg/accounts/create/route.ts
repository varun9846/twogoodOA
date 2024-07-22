import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { AccountCreateSchema, UserCreateSchema, UserCreateType, VlanCreateSchema } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import bcrypt from "bcrypt";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import { HttpStatusCode } from "axios";
import { StopError } from "@/app/core/utils/utils";
import GetAllResponse from "../../Types/GetAllResponse";
import parseResponse from "../../parsers/VSGResParser";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";


export async function POST( request: NextRequest, nextResponse: NextResponse) {
    // logIncomingRequests(request);
    const response = new ResponseDTO();
    try {
        // https://212.72.29.66/api/?op=account_add&api_password=admin&creator=TestMOH1&type=userid&userid=userIdTestAc12&password=password123&description=description&plan_name=MOH_Unlimited
        const requestBody = AccountCreateSchema.parse(await request.json());
        const { 
            userid,
            password,
            description,
            sharing_max,
            creator,
            type,
            count,
            enabled,
            add_transaction,
            plan_name
        } = requestBody;

        const res = await callVSG(
            VSGApis.account_add,
            {
                userid,
                password,
                description,
                sharing_max,
                creator,
                type,
                count,
                enabled,
                add_transaction,
                plan_name
            }
        );

        let parsedRes;
        if (res) {
            parsedRes = parseResponse(res);
            response.setData(parsedRes);
            if (parsedRes.result == "error") {
                throw new StopError("Code: "+parsedRes.resultcode+", "+parsedRes.error);
            }
        } else {
            throw new Error();
        }

    } catch (error) {
        response.handleError(error, request);
    }
    return NextResponse.json(response, { status: response.statusCode });    
    
}