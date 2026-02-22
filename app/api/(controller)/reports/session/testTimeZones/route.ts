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

    let fromMomentZoned = moment.tz(requestBody.from, "Asia/Muscat").tz("UTC");

    console.log("fromMomentZoned", fromMomentZoned);
    console.log("fromMomentZoned", fromMomentZoned.tz("UTC"));

    let from = moment(requestBody.from);
    let to = moment(requestBody.to);

    const testTimeZonesRes = await testTimeZones(
      from.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
      to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
    );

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
