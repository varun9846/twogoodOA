import ResponseDTO from "@/app/api/_dto/api/response";
import { getDeviceDataByVlanAndDateRange } from "@/app/api/dataHubServer/methods";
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

    const data = await getDeviceDataByVlanAndDateRange(
      vlan,
      from.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
      to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
    );

    const transformed = {
      device: data.map((d) => d.device || "Unknown"),
      sessions: data.map((d) => Number(d.session_count) || 0),
      session_percent: data.map((d) => Number(d.session_share_percent) || 0),
    };

    response.setData({ ...transformed });
  } catch (error) {
    response.handleError(error, request);
  } finally {
  }
  return NextResponse.json(response, { status: response.statusCode });
}
