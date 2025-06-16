import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema } from "@/app/core/models/schemas";
import { db } from "@/app/db/prisma/mysql";
import { callVSG } from "../../VSGHelper";
import VSGApis from "../../VSGApis";
import parser from "../../parsers/GetAllParser";
import GetAllResponse from "../../Types/GetAllResponse";
import { StopError } from "@/app/core/utils/utils";

export async function POST(request: NextRequest) {
  const response = new ResponseDTO();

  try {
    const body = await request.json();
    const { id } = SearchSchema.parse(body);

    if (!id) {
      throw new StopError("Missing required field: `id` (Site ID).");
    }

    const site = await db.sites.findFirst({ where: { id } });

    if (!site || !site.url) {
      throw new StopError(`Site not found or URL not configured for ID: ${id}`);
    }

    const rawRes = await callVSG(VSGApis.plan_get_all, site);
    const parsed: GetAllResponse = parser(rawRes);
    const plans = parsed.records;

    await db.$transaction(
      plans.map((plan) =>
        db.plan.upsert({
          where: {
            planId_siteId: {
              planId: plan.plan_id,
              siteId: site.id,
            },
          },
          update: {
            planName: plan.plan_name,
            description: JSON.stringify(plan),
            updatedAt: new Date(),
          },
          create: {
            planId: plan.plan_id,
            planName: plan.plan_name,
            description: JSON.stringify(plan),
            site: {
              connect: { id: site.id },
            },
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        })
      )
    );

    response.setData({
      list: plans,
      total: plans.length,
    });
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
