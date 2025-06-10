import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema } from "@/app/core/models/schemas";
import { db } from "@/app/db/prisma/mysql";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import parser from "../../parsers/GetAllParser";
import GetAllResponse from "../../Types/GetAllResponse";
import { StopError } from "@/app/core/utils/utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    const requestBody = SearchSchema.parse(await request.json()); // Schema with optional password
    const { id } = requestBody;

    if (!id) {
      throw new StopError("Error: Specify Site ID in ID field.");
    }

    const site = await db.sites.findFirst({where: { id }});

    if (!site || !site.url) {
      throw new StopError("Error: No Site found or URL not defined for Site Id "+id);
    }

    const res = await callVSG(VSGApis.plan_get_all, site);

    if (res) {
      const parsedRes: GetAllResponse = parser(res);
      response.setData({
        list: parsedRes.records,
        total: parsedRes.count,
        site: site.name
      });
    } else {
      response.setData({
        list: [],
        total: 0,
        message: "Gateway Empty response",
        site: site.name
      });
    }

  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }
  return NextResponse.json(response, { status: response.statusCode });
}
