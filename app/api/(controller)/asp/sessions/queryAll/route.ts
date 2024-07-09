// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { getSessions } from "@/app/api/ASPHelper/Apis";
import { SessionSearchSchema } from "@/app/core/models/schemas";
import ResponseDTO from "@/app/api/_dto/api/response";
const moment = require('moment');

export async function POST( request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {

    const requestBody = SessionSearchSchema.parse(await request.json());
    const { 

      page, 
      pageSize,
      fromDate,
      toDate,

      ipAddress,
      macAddress,
      os,
      source,
      vlan,
      localId

    } = requestBody;

    let params = {
      page: page,
      limit: pageSize,
      sessionStartDateTimeStart: fromDate,
      sessionStopDateTimeStart: fromDate,
      sessionStartDateTimeEnd: toDate,
      sessionStopDateTimeEnd: toDate,
    };

    if (ipAddress && ipAddress.length > 0) {
      params["ipAddress"] = ipAddress;
    }
    if (macAddress && macAddress.length > 0) {
      params["macAddress"] = macAddress;
    }
    if (os && os.length > 0) {
      params["os"] = os;
    }
    if (source && source.length > 0) {
      params["source"] = source;
    }
    if (vlan && vlan.length > 0) {
      params["vlan"] = vlan;
    }
    if (localId && localId.length > 0) {
      params["localId"] = localId;
    }

    let data = await getSessions(params, "all");

    const res = {
      list: [],
      total: 0
    };
    if (data && data.result == "ok") {
      res.list = data.data.session;
      res.total = data.count;
    }

    response.setData(res);

  } catch (error) {
      response.handleError(error, request);
  }
  return NextResponse.json(response, { status: response.statusCode });    
}