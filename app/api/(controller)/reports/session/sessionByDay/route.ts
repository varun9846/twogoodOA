// @ts-nocheck
import ResponseDTO from "@/app/api/_dto/api/response";
import { getDailySessionsByVlanAndDateRange } from "@/app/api/dataHubServer/methods";
import { ReportsUISearchParamsSchema } from "@/app/core/models/schemas";
import { StopError } from "@/app/core/utils/utils";
import moment from "moment";
import { NextRequest, NextResponse } from "next/server";
import findOneVlanGroup from "../../../vlanGroup/findOne/findOneService";
import { getVlansByList } from "@/app/api/services/vlan/getVlansByList";
import { getComaSeperatedVlanListString } from "@/app/api/(controller)/reports/session/session-reports-utils";

export async function POST(request: NextRequest) {
  const response = new ResponseDTO();

  try {
    const reportByEachVlan =
      request.nextUrl.searchParams.get("reportByEachVlan") === "true";  //if it is api url is true it sets to true otherwise false

    const body = ReportsUISearchParamsSchema.parse(await request.json());
    const { vlanList, vlanGroup, from, to } = body;

    if ((!vlanList || vlanList.length === 0) && !vlanGroup) {
      throw new StopError("Either vlanList or vlanGroup must be provided.");
    }

    let vlans: { vlan: string;[key: string]: any }[] = [];

    let comaSeperatedVlanListString = "";

    if (vlanGroup && (!vlanList || vlanList.length === 0)) {
      const group = await findOneVlanGroup(vlanGroup, {
        includeVlans: true,
        includePlans: true
      });
      vlans = group.vlans; // already full details
      comaSeperatedVlanListString = vlans.map((v) => `'${v.vlan}'`).join(",");

    } else {
      // vlanList provided, fetch full details
      comaSeperatedVlanListString = getComaSeperatedVlanListString(vlanList);
    }

    const data = await getDailySessionsByVlanAndDateRange(
      comaSeperatedVlanListString,
      moment(from).startOf("day").format("YYYY-MM-DD HH:mm:ss"),
      moment(to).endOf("day").format("YYYY-MM-DD HH:mm:ss"),
      reportByEachVlan
    );



    if (reportByEachVlan) {
      // group rows by vlan
      const vlanMap: Record<string, (typeof vlans)[0][]> = {};
      for (const row of data) {
        if (!vlanMap[row.vlan]) vlanMap[row.vlan] = [];
        vlanMap[row.vlan].push(row);
      }

      const result = Object.entries(vlanMap).map(([vlanId, rows]) => {
        // find full details from `vlans` array
        const vlanDetails = vlans.find((v) => v.vlan === vlanId) || {
          vlan: vlanId
        };

        return {
          vlan: vlanDetails,
          chartData: {
            day_label: rows.map((r) =>
              moment(r.day_label).format("DD-MM-YYYY")
            ),
            download_gb: rows.map((r) => r.download_gb),
            upload_gb: rows.map((r) => r.upload_gb),
            total_gb: rows.map((r) => r.total_gb),
            cumulative_total_gb: rows.map((r) => r.cumulative_total_gb),
            sessions: rows.map((r) => r.sessions)
          },
          tableData: rows
        };
      });

      response.setData(result);
    } else {
      // cumulative behavior
      response.setData({
        chartData: {
          day_label: data.map((d) => moment(d.day_label).format("DD-MM-YYYY")),
          download_gb: data.map((d) => d.download_gb),
          upload_gb: data.map((d) => d.upload_gb),
          total_gb: data.map((d) => d.total_gb),
          cumulative_total_gb: data.map((d) => d.cumulative_total_gb),
          sessions: data.map((d) => d.sessions)
        },
        tableData: data
      });
    }
  } catch (error) {
    response.handleError(error, request);
  }

  return NextResponse.json(response, { status: response.statusCode });
}
