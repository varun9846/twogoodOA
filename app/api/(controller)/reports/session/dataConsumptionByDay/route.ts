import ResponseDTO from "@/app/api/_dto/api/response";
import { dataConsumptionByDayByRangeByVlan } from "@/app/api/dataHubServer/methods";
import { ReportsUISearchParamsSchema } from "@/app/core/models/schemas";
import { StopError } from "@/app/core/utils/utils";
import moment from "moment";
import { NextRequest, NextResponse } from "next/server";
import { getComaSeperatedVlanListString } from "@/app/api/(controller)/reports/session/session-reports-utils";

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

    const data = await dataConsumptionByDayByRangeByVlan(
      comaSeperatedVlanListString,
      from.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
      to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
    );

    const transformed = {
      day_label: data.map((d) => d.day_label),
      download_gb: data.map((d) => d.download_gb),
      upload_gb: data.map((d) => d.upload_gb)
    };

    response.setData({ ...transformed });
  } catch (error) {
    response.handleError(error, request);
  } finally {
  }
  return NextResponse.json(response, { status: response.statusCode });
}
