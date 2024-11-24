import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema } from "@/app/core/models/schemas";
import { db } from "@/app/db/prisma/mysql";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import parser from "../../parsers/GetAccount";
import { isEmpty } from "lodash";
import { StopError } from "@/app/core/utils/utils";
import GetAccount from "../../Types/GetAccountType";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {

        const requestBody = SearchSchema.parse(await request.json());
        const { id, code } = requestBody;
        
        if ((!id || isEmpty(id) || id == null) && (!code || isEmpty(code) || code == null)) {
            throw new StopError("UserId or Code is must be provded!");
        }
        
        let reqData = {};
        if (id) {
            reqData = { 
                userid: id 
            };
        } else {
            reqData = { 
                code: code
            };
        }

        const res = await callVSG(
            VSGApis.account_get,
            reqData            
        );

        if (res) {
            const parsedRes: GetAccount = parser(res);
            response.setData(parsedRes);
        } else {
            response.setData(null);
        }

    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }
    return NextResponse.json(response, { status: response.statusCode });    
}