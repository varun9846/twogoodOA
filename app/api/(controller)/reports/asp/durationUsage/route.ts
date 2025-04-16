// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { getDurationUsage } from "@/app/api/ASPHelper/Apis";
const moment = require('moment');

export async function POST(
  request: NextRequest,
  response: NextResponse
) {

  try {

    const currentDate = moment();
    const endDateFormatted = currentDate.endOf('day').format('YYYY-MM-DD HH:mm:ss');

    let params = {
      startDate: "2025-04-01 00:00:00",
      endDate: endDateFormatted
    };

    let report = await getDurationUsage(params);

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