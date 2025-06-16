// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { getReportByOS } from "@/app/api/ASPHelper/Apis";
import { SearchSchema } from "@/app/core/models/schemas";
import { db } from "@/app/db/prisma/mysql";
import { StopError } from "@/app/core/utils/utils";

const moment = require("moment");

export async function POST(request: NextRequest, response: NextResponse) {
  try {
    const requestBody = SearchSchema.parse(await request.json());
    const { siteId, range } = requestBody;

    const siteExist = await db.sites.findFirst({ where: { id: siteId } });

    if (!siteExist || !siteExist.siteToken) {
      throw new StopError(
        "Error: No Site or No Site Token Defined for SiteId" + siteId
      );
    }

    const currentDate = moment();
    const endDateFormatted = currentDate
      .endOf("day")
      .format("YYYY-MM-DD HH:mm:ss");

    let startDate;

    switch (range) {
      case "1m":
        startDate = currentDate.clone().subtract(1, "month").startOf("day");
        break;
      case "2m":
        startDate = currentDate.clone().subtract(2, "months").startOf("day");
        break;
      case "1w":
        startDate = currentDate.clone().subtract(7, "days").startOf("day");
        break;
      case "today":
      default:
        startDate = currentDate.clone().startOf("day");
        break;
    }

    let params = {
      startDate: startDate.format("YYYY-MM-DD HH:mm:ss"),
      endDate: endDateFormatted,
    };

    let report = await getReportByOS(params, siteExist.siteToken);

    return NextResponse.json(
      {
        message: "Successfull",
        data: report,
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
