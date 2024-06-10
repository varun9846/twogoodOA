import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema } from "@/app/core/models/schemas";
import { db } from "@/app/db/prisma/mysql";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import parser from "../../parsers/GetAllParser";
import GetAllResponse from "../../Types/GetAllResponse";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {

        const requestBody = SearchSchema.parse(await request.json());
        const { planName } = requestBody;

        const res = await callVSG(
            VSGApis.account_get_all,
            { plan_name: planName }
        );

        if (res) {
            const parsedRes: GetAllResponse  = parser(res);

            response.setData({
                list: parsedRes.records,
                total: parsedRes.count
            });
        } else {
            response.setData({
                list: [],
                total: 0
            });
        }

    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }
    return NextResponse.json(response, { status: response.statusCode });    
}