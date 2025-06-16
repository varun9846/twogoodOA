// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { getDurationUsage, getSessionSummary } from "@/app/api/ASPHelper/Apis";
import { SearchSchema } from "@/app/core/models/schemas";
import { db } from "@/app/db/prisma/mysql";
import { StopError } from "@/app/core/utils/utils";
const moment = require('moment');

export async function POST(
  request: NextRequest,
  response: NextResponse
) {

  try {
    const requestBody = SearchSchema.parse(await request.json());
    const { siteId } = requestBody;

    const siteExist = await db.sites.findFirst({ where: { id: siteId } });
    
    if (!siteExist || !siteExist.siteToken) {
      throw new StopError(
        "Error: No Site or No Site Token Defined for SiteId"+siteId
      );
    }

    const currentDate = moment();
    const startDateFormatted = currentDate.startOf('day').format('YYYY-MM-DD HH:mm:ss');
    const endDateFormatted = currentDate.endOf('day').format('YYYY-MM-DD HH:mm:ss');

    let params = {
      startDate: startDateFormatted,
      endDate: endDateFormatted
    };

    let report = await getSessionSummary(params, siteExist.siteToken);

    return NextResponse.json(
      {
        message: "Successfull",
        data: report
      },
      { status: 201 }
    );

  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message: "Something went wrong",
      ...error,
    });
  }
}