import ResponseDTO from "@/app/api/_dto/api/response";
import { getPeakHoursByVlanAndDateRange } from "@/app/api/dataHubServer/methods";
import { ReportsUISearchParamsSchema } from "@/app/core/models/schemas";
import moment from "moment";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    const requestBody = ReportsUISearchParamsSchema.parse(await request.json());
    const { vlan } = requestBody;

    let from = moment(requestBody.from);
    let to = moment(requestBody.to);

    const data = await getPeakHoursByVlanAndDateRange(
      vlan,
      from.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
      to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
    );

    const transformed = {
      hour_of_day: data.map((d) => d.hour_of_day),
      hod: data.map((d) => d.hod),
      sessions: data.map((d) => d.total_sessions),
      download_gb: data.map((d) => d.total_download_usage),
      upload_gb: data.map((d) => d.total_upload_usage),
    };

    response.setData({ ...transformed });
  } catch (error) {
    response.handleError(error, request);
  } finally {
  }
  return NextResponse.json(response, { status: response.statusCode });
}
