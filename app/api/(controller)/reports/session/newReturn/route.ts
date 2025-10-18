import ResponseDTO from "@/app/api/_dto/api/response";
import { getNewReturnByVlanAndDateRange } from "@/app/api/dataHubServer/methods";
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

    const data = await getNewReturnByVlanAndDateRange(
      vlan,
      from.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
      to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
    );

    const transformed = {
      new_user_percent: data.map((d) => d.new_user_percent),
      returning_user_percent: data.map((d) => d.returning_user_percent),
    };

    response.setData({ ...transformed });
  } catch (error) {
    response.handleError(error, request);
  } finally {
  }
  return NextResponse.json(response, { status: response.statusCode });
}
