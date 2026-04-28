import ResponseDTO from "@/app/api/_dto/api/response";
import { getPeakHoursByVlanAndDateRange } from "@/app/api/dataHubServer/methods";
import { ReportsUISearchParamsSchema } from "@/app/core/models/schemas";
import { StopError } from "@/app/core/utils/utils";
import moment from "moment";
import { NextRequest, NextResponse } from "next/server";
import {getComaSeperatedVlanListString} from "@/app/api/(controller)/reports/session/session-reports-utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    const requestBody = ReportsUISearchParamsSchema.parse(await request.json());
    const { vlanList } = requestBody;

    if (!vlanList || vlanList.length == 0)
      new StopError("vlanList is empty, one vlan is must.");

    const comaSeperatedVlanListString = getComaSeperatedVlanListString(vlanList);

    let from = moment(requestBody.from);
    let to = moment(requestBody.to);

    const data = await getPeakHoursByVlanAndDateRange(
      comaSeperatedVlanListString,
      from.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
      to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
    );

    // Get top 10 hours by session count
    const sortedData = data
      .sort((a, b) => b.sessions - a.sessions)
      .slice(0, 10);

    const transformed = {
      hod: sortedData.map((d) => d.hod),
      sessions: sortedData.map((d) => d.sessions)
    };

    response.setData({ ...transformed });
  } catch (error) {
    response.handleError(error, request);
  } finally {
  }
  return NextResponse.json(response, { status: response.statusCode });
}
