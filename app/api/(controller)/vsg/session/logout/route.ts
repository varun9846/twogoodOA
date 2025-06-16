import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import {
  ActiveSessionSearchSchema,
  SearchSchema,
} from "@/app/core/models/schemas";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import { StopError } from "@/app/core/utils/utils";
import parseResponse from "../../parsers/VSGResParser";
import { db } from "@/app/db/prisma/mysql";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    const requestBody = ActiveSessionSearchSchema.parse(await request.json());
    const { client_mac, vlanId } = requestBody;

    if (!client_mac) {
      throw new StopError("Client MAC is Must to logout!");
    }
    if (!vlanId) {
      throw new StopError("vlanId is Must to logout!");
    }

    const vlanExist = await db.vlan.findFirst({
      where: { id: vlanId },
      include: { site: true },
    });

    if (!vlanExist || !vlanExist.site || !vlanExist.site.url) {
      throw new StopError(
        "Error: No Vlan or No Site Defined for Vlan found or URL not defined"
      );
    }

    const res = await callVSG(VSGApis.auth_logout, vlanExist.site, {
      client_mac: client_mac,
    });

    if (res) {
      const parsedRes = parseResponse(res) as any;

      if (parsedRes.result == "ok") {
        response.message = "LoggedOut Successfull";
        response.setData(parsedRes);
      } else {
        throw new StopError("Failed to logout");
      }
    } else {
      throw new StopError("Failed to logout");
    }
  } catch (error) {
    response.handleError(error, request);
  }
  return NextResponse.json(response, { status: response.statusCode });
}
