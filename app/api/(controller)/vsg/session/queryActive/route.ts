import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import {
  ActiveSessionSearchSchema,
  SearchSchema,
} from "@/app/core/models/schemas";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import parser from "../../parsers/GetAllParser";
import GetAllResponse from "../../Types/GetAllResponse";
import { db } from "@/app/db/prisma/mysql";
import { StopError } from "@/app/core/utils/utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    const requestBody = ActiveSessionSearchSchema.parse(await request.json());
    const { userId, vlan, client_ip, client_mac, logged_in_start, logged_in_end } = requestBody;

    const vlanExist = await db.vlan.findFirst({
      where: { id: vlan.id },
      include: { site: true },
    });

    if (!vlanExist || !vlanExist.site || !vlanExist.site.url) {
      throw new StopError(
        "Error: No Vlan or No Site Defined for Vlan found or URL not defined"
      );
    }

    const res = await callVSG(VSGApis.session_monitor_get_all, vlanExist.site, {
      userid: userId,
      client_mac: client_mac,
      client_ip: client_ip,
      vlan: `${vlanExist.vlan} (${vlanExist.vlanName})`,
      logged_in_start,
      logged_in_end
    });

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
  }
  return NextResponse.json(response, { status: response.statusCode });
}
