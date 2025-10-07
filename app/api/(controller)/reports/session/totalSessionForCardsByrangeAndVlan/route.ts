import ResponseDTO from "@/app/api/_dto/api/response";
import { getSessionsByDateAndVlan } from "@/app/api/dataHubServer/methods";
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

    const totalSessionData = await getSessionsByDateAndVlan(
      vlan,
      from.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
      to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
    );

    const diff = to.diff(from, "days");
    console.log("diff---------  ", diff);
    let lastDaySessionsData = null;
    if (diff > 1) {
      let temp = await getSessionsByDateAndVlan(
        vlan,
        to.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
        to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
      );

      temp = temp && temp[0];

      lastDaySessionsData = {
        ...temp,
        date: to.format("YYYY-MM-DD HH:mm:ss"),
      };
    }

    response.setData({
      totalSessionData: totalSessionData && totalSessionData[0],
      lastDaySessionsData,
    });
  } catch (error) {
    response.handleError(error, request);
  } finally {
  }
  return NextResponse.json(response, { status: response.statusCode });
}
