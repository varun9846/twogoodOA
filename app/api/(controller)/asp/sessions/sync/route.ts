// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { getSessions } from "@/app/api/ASPHelper/Apis";
import { SessionSearchSchema } from "@/app/core/models/schemas";
import ResponseDTO from "@/app/api/_dto/api/response";
import { StopError } from "@/app/core/utils/utils";
const moment = require('moment');

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  const failedRecords = [];

  try {
    const requestBody = SessionSearchSchema.parse(await request.json());
    const { page, pageSize, fromDate, toDate, ipAddress, macAddress, os, source, vlan, localId } = requestBody;

    let params = {
      page: page,
      limit: pageSize,
      sessionStartDateTimeStart: fromDate,
      sessionStopDateTimeStart: fromDate,
      sessionStartDateTimeEnd: toDate,
      sessionStopDateTimeEnd: toDate,
    };

    if (ipAddress && ipAddress.length > 0) params["ipAddress"] = ipAddress;
    if (macAddress && macAddress.length > 0) params["macAddress"] = macAddress;
    if (os && os.length > 0) params["os"] = os;
    if (source && source.length > 0) params["source"] = source;
    if (vlan && vlan.length > 0) params["vlan"] = vlan;
    if (localId && localId.length > 0) params["localId"] = localId;

    let data = await getSessions(params, "all");

    
    if (data && data.result === "ok") {
      for (const session of data.data.session) {
        // if (session.vlan && session.vlan.length > 0) { 
          try {
            await prisma.session.upsert({
              where: { sessionId: session.sessionId },
              update: {
                siteToken: session.siteToken,
                localId: session.localId,
                source: session.source,
                nasIpAddress: session.nasIpAddress,
                vlan: session.vlan,
                duration: session.duration,
                download: session.download,
                upload: session.upload,
                macAddress: session.macAddress,
                ipAddress: session.ipAddress,
                userAgent: session.userAgent,
                device: session.device,
                browser: session.browser,
                os: session.os,
                terminateCause: session.terminateCause,
                sessionUpdatedDatetime: new Date(session.sessionUpdatedDatetime.timestamp * 1000),
                sessionStartDatetime: new Date(session.sessionStartDatetime.timestamp * 1000),
                sessionStartDatetimeLocal: new Date(session.sessionStartDatetimeLocal.date),
                sessionStopDatetime: new Date(session.sessionStopDatetime.timestamp * 1000),
              },
              create: {
                siteToken: session.siteToken,
                sessionId: session.sessionId,
                localId: session.localId,
                source: session.source,
                nasIpAddress: session.nasIpAddress,
                vlan: session.vlan,
                duration: session.duration,
                download: session.download,
                upload: session.upload,
                macAddress: session.macAddress,
                ipAddress: session.ipAddress,
                userAgent: session.userAgent,
                device: session.device,
                browser: session.browser,
                os: session.os,
                terminateCause: session.terminateCause,
                sessionUpdatedDatetime: new Date(session.sessionUpdatedDatetime.timestamp * 1000),
                sessionStartDatetime: new Date(session.sessionStartDatetime.timestamp * 1000),
                sessionStartDatetimeLocal: new Date(session.sessionStartDatetimeLocal.date),
                sessionStopDatetime: new Date(session.sessionStopDatetime.timestamp * 1000),
              },
            });
          } catch (err) {
            console.error(`Failed to store session with ID ${session.sessionId}: `, err);
            failedRecords.push({ sessionId: session.sessionId, error: err.message });
          }
        
      }
    }

    if (failedRecords.length > 0) {
      response.setData({
        message: "Some sessions failed to store.",
        failedRecords,
      });
    } else {
      response.setData({ 
        message: "All sessions stored successfully",
        records: data.count
      });
    }

  } catch (error) {
    response.handleError(error, request);
  }

  return NextResponse.json(response, { status: response.statusCode });
}