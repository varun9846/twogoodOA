import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import {
  AccountCreateSchema,
  AccountPasswordChangeSchema,
} from "@/app/core/models/schemas";
import { StopError } from "@/app/core/utils/utils";
import parseResponse from "../../parsers/VSGResParser";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import { isEmpty } from "lodash";
import { db } from "@/app/db/prisma/mysql";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    const requestBody = AccountPasswordChangeSchema.parse(await request.json());
    const { userid, password, description, code, vlanId } = requestBody;

    const vlanExist = await db.vlan.findFirst({
      where: { id: vlanId },
      include: { site: true },
    });

    if (!vlanExist || !vlanExist.site || !vlanExist.site.url) {
      throw new StopError(
        "Error: No Vlan or No Site Defined for Vlan or URL not defined"
      );
    }

    if (
      (!userid || isEmpty(userid) || userid == null) &&
      (!code || isEmpty(code) || code == null)
    ) {
      throw new StopError("UserId or Code is must be provded!");
    }

    const reqData = {
      password,
      description,
    } as any;
    if (userid) {
      reqData.userid = userid;
    } else {
      reqData.code = code;
    }

    const res = await callVSG(VSGApis.account_update, vlanExist.site, reqData);

    let parsedRes;
    if (res) {
      parsedRes = parseResponse(res);
      response.setData(parsedRes);
      if (parsedRes.result == "error") {
        throw new StopError(
          "Code: " + parsedRes.resultcode + ", " + parsedRes.error
        );
      }
    } else {
      throw new Error();
    }
  } catch (error) {
    response.handleError(error, request);
  }
  return NextResponse.json(response, { status: response.statusCode });
}
