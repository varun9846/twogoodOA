import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { AccountDeleteSchema } from "@/app/core/models/schemas";
import { StopError } from "@/app/core/utils/utils";
import parseResponse from "../../parsers/VSGResParser";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import { isEmpty } from "lodash";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {
        const requestBody = AccountDeleteSchema.parse(await request.json());
        const {
            userid
        } = requestBody;

        if ((!userid || isEmpty(userid) || userid == null)) {
            throw new StopError("UserId is must be provded!");
        }
        
        const reqData = {
            userid: userid            
        };

        const res = await callVSG(
            VSGApis.account_delete,
            reqData            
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