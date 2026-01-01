import ResponseDTO from "@/app/api/_dto/api/response";
import {
  getSessionsByDateAndVlan,
  testTimeZones
} from "@/app/api/dataHubServer/methods";
import { ReportsUISearchParamsSchema } from "@/app/core/models/schemas";
import { StopError } from "@/app/core/utils/utils";
import moment from "moment-timezone";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    console.log("In TesstTimeZone api");

    const requestBody = ReportsUISearchParamsSchema.parse(await request.json());

    let from = moment.tz(requestBody.from, "Asia/Muscat").tz("UTC");

    console.log("From", from);
    console.log("From", from.tz("UTC"));

    const testTimeZonesRes = await testTimeZones(from.startOf("day").format());

    response.setData({
      testTimeZonesRes
    });
  } catch (error) {
    console.error(error);
    response.handleError(error, request);
  } finally {
  }
  return NextResponse.json(response, { status: response.statusCode });
}
