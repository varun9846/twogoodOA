import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { AccountSearchSchema, SearchSchema } from "@/app/core/models/schemas";
import { db } from "@/app/db/prisma/mysql";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import parser from "../../parsers/GetAllParser";
import GetAllResponse from "../../Types/GetAllResponse";
import { StopError } from "@/app/core/utils/utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {

    const requestBody = AccountSearchSchema.parse(await request.json());
    const { dateRange, plan, vlan, userId } = requestBody;

    const vlanExist = await db.vlan.findFirst({ where: { id: vlan.id }, include: { site: true } });

    if (!vlanExist || !vlanExist.site || !vlanExist.site.url) {
      throw new StopError(
        "Error: No Vlan or No Site Defined for Vlan found or URL not defined"
      );
    }

    const reqBody: any = {};

    if (dateRange?.startDate && dateRange?.endDate) {
      reqBody.created_start = dateRange.startDate + " 00:00";
      reqBody.created_end = dateRange.endDate + " 23:59";
    }
    if (plan?.label) reqBody.plan_name = plan.label;
    if (userId) reqBody.description = userId;

    const res = await callVSG(VSGApis.account_get_all, vlanExist.site, reqBody);

    if (res) {
      const parsedRes: GetAllResponse = parser(res);
      response.setData({
        list: parsedRes.records,
        total: parsedRes.count,
      });
    } else {
      response.setData({
        list: [],
        total: 0,
      });
    }

  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }
  return NextResponse.json(response, { status: response.statusCode });
}


export async function getAccountsFromVSG(reqBody: any, site: any): Promise<GetAllResponse | null> {
  try {
    const res = await callVSG(VSGApis.account_get_all, site, reqBody);

    if (res) {
      const parsedRes: GetAllResponse = parser(res);
      return parsedRes;
    } else {
      return { records: [], count: 0 } as any;
    }

  } catch (error) {
    console.error("Error in getAccountsFromVSG:", error);
    return null;
  }
}