import ResponseDTO from "@/app/api/_dto/api/response";
import { getBrowserDataByVlanAndDateRange } from "@/app/api/dataHubServer/methods";
import { ReportsUISearchParamsSchema } from "@/app/core/models/schemas";
import { StopError } from "@/app/core/utils/utils";
import moment from "moment";
import { NextRequest, NextResponse } from "next/server";
import {getComaSeperatedVlanListString} from "@/app/api/(controller)/reports/session/session-reports-utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    console.log("In browser analysis");
    const requestBody = ReportsUISearchParamsSchema.parse(await request.json());
    const { vlanList } = requestBody;

    if (!vlanList || vlanList.length == 0)
      new StopError("vlanList is empty, one vlan is must.");

    const comaSeperatedVlanListString = getComaSeperatedVlanListString(vlanList);

    let from = moment(requestBody.from);
    let to = moment(requestBody.to);

    const data = await getBrowserDataByVlanAndDateRange(
      comaSeperatedVlanListString,
      from.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
      to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
    );

    const transformed = {
      browser: data.map((d) => d.browser || "Unknown"),
      sessions: data.map((d) => Number(d.session_count) || 0),
      session_percent: data.map((d) => Number(d.session_share_percent) || 0)
    };

    const tableData = data.map((item) => ({
      browser: item.browser || "Unknown",
      sessions: Number(item.session_count) || 0,
      session_percent: Number(item.session_share_percent) || 0
    }));

    response.setData({ chartData: transformed, tableData: tableData });
  } catch (error) {
    response.handleError(error, request);
  } finally {
  }
  return NextResponse.json(response, { status: response.statusCode });
}
