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

        const res = await callVSG(
            VSGApis.plan_get_all
        );

        if (res) {
            const parsedRes: GetAllResponse  = parser(res);
            const planDetails = parsedRes.records;

            // parsedRes.records have those details from vsg
            // code here to insert in table and sync update if same vlan already exists don't add check on plan_id 
            for (const plan of planDetails) {
                await db.plan.upsert({
                  where: { planId: plan.plan_id },
                  update: {
                    planName: plan.plan_name,
                    description: JSON.stringify(plan),
                    updatedAt: new Date(),
                  },
                  create: {
                    planId: plan.plan_id,
                    planName: plan.plan_name,
                    description: JSON.stringify(plan),
                    createdAt: new Date(),
                    updatedAt: new Date(),
                  },
                });
              }
        
              response.setData({
                list: planDetails,
                total: planDetails.length,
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