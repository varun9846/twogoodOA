import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { ActiveSessionSearchSchema, SearchSchema } from "@/app/core/models/schemas";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import parser from "../../parsers/GetAllParser";
import GetAllResponse from "../../Types/GetAllResponse";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {

        const requestBody = ActiveSessionSearchSchema.parse(await request.json());
        const { 
            userId,
            vlan,
            client_ip,
            client_mac
        } = requestBody;

        const res = await callVSG(
            VSGApis.session_monitor_get_all,
            { 
                userid: userId,
                client_mac: client_mac,
                client_ip: client_ip,
                vlan: vlan
            }
        );

        if (res) {
            console.log("------------------------------------------------------------------");
            console.log(res);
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
    }
    return NextResponse.json(response, { status: response.statusCode });    
}