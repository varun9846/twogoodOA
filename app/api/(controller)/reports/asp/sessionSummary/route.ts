// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { getDurationUsage, getSessionSummary } from "@/app/api/ASPHelper/Apis";
const moment = require('moment');

export async function POST(
  request: NextRequest,
  response: NextResponse
) {

  try {
    const currentDate = moment();
    const startDateFormatted = currentDate.startOf('day').format('YYYY-MM-DD HH:mm:ss');
    const endDateFormatted = currentDate.endOf('day').format('YYYY-MM-DD HH:mm:ss');

    let params = {
      startDate: startDateFormatted,
      endDate: endDateFormatted
    };

    let report = await getSessionSummary(params);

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