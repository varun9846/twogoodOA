import ResponseDTO from "@/app/api/_dto/api/response";
import { getSessionsByDateAndVlan } from "@/app/api/dataHubServer/methods";
import { ReportsUISearchParamsSchema } from "@/app/core/models/schemas";
import { StopError } from "@/app/core/utils/utils";
import moment from "moment";
import { NextRequest, NextResponse } from "next/server";
import {getComaSeperatedVlanListString} from "@/app/api/(controller)/reports/session/session-reports-utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    console.log("In total session cards api");
    const requestBody = ReportsUISearchParamsSchema.parse(await request.json());
    const { vlanList } = requestBody;

    if (!vlanList || vlanList.length == 0)
      new StopError("vlanList is empty, one vlan is must.");

    const comaSeperatedVlanListString = getComaSeperatedVlanListString(vlanList);

    let from = moment(requestBody.from);
    let to = moment(requestBody.to);

    const totalSessionData = await getSessionsByDateAndVlan(
      comaSeperatedVlanListString,
      from.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
      to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
    );

    const diff = to.diff(from, "days");
    let lastDaySessionsData = null;
    if (diff > 1) {
      let temp = await getSessionsByDateAndVlan(
        comaSeperatedVlanListString,
        to.startOf("day").format("YYYY-MM-DD HH:mm:ss"),
        to.endOf("day").format("YYYY-MM-DD HH:mm:ss")
      );

      temp = temp && temp[0];

      lastDaySessionsData = {
        ...temp,
        date: to.format("YYYY-MM-DD HH:mm:ss")
      };
    }

    response.setData({
      totalSessionData: totalSessionData && totalSessionData[0],
      lastDaySessionsData
    });
  } catch (error) {
    console.error(error);
    response.handleError(error, request);
  } finally {
  }
  return NextResponse.json(response, { status: response.statusCode });
}
