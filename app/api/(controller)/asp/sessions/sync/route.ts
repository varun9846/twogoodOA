// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { getSessions } from "@/app/api/ASPHelper/Apis";
import { SessionSearchSchema } from "@/app/core/models/schemas";
import ResponseDTO from "@/app/api/_dto/api/response";
import { StopError } from "@/app/core/utils/utils";
const moment = require('moment');
import fs from 'fs';  // Import fs to handle file operations
import path from 'path';

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  const failedRecords = [];
  const vlanCounts = {};
  const logFilePath = path.join(process.cwd(), 'session_sync.log'); // Log file path

  // Function to log data to file
  const logToFile = (logData: string) => {
    const timestamp = new Date().toISOString();
    fs.appendFileSync(logFilePath, `[${timestamp}] ${logData}\n`, 'utf8');
  };


  try {
    const requestBody = SessionSearchSchema.parse(await request.json());

    const { page, pageSize, fromDate, toDate, ipAddress, macAddress, os, source, vlan, localId } = requestBody;

    // VLAN can be a list, handle it as an array
    const vlans = Array.isArray(vlan) ? vlan : [vlan];  // Ensure it's an array

    // Loop through each VLAN and perform separate operations
    for (const singleVlan of vlans) {
      
      const sessionStopDateTimeEnd = moment(fromDate, 'YYYY-MM-DD HH:mm:ss').add(1, 'days').endOf('day').format('YYYY-MM-DD HH:mm:ss'); // Add one day

      let params = {
        page: page,
        limit: pageSize,
        sessionStartDateTimeStart: fromDate,
        sessionStopDateTimeStart: fromDate,
        sessionStartDateTimeEnd: toDate,
        sessionStopDateTimeEnd,
        vlan: singleVlan,  // Pass one VLAN at a time
      };

      if (ipAddress && ipAddress.length > 0) params["ipAddress"] = ipAddress;
      if (macAddress && macAddress.length > 0) params["macAddress"] = macAddress;
      if (os && os.length > 0) params["os"] = os;
      if (source && source.length > 0) params["source"] = source;
      if (localId && localId.length > 0) params["localId"] = localId;

      logToFile(`Params : ${JSON.stringify(params)}`);  // Log request body

      let data = await getSessions(params, "all");

      console.log("Res:", data);

      if (data && data.result === "ok") {

        if (data.count != '0') {
          let countForVlan = 0;
          for (const session of data.data.session) {
            try {
              await prisma.session.upsert({
                where: { sessionId: session.sessionId }, // Make unique ID by appending VLAN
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
  
              countForVlan++;  // Increment count for current VLAN
  
            } catch (err) {
              console.error(`Failed to store session with ID ${session.sessionId}: `, err);
              failedRecords.push({ sessionId: session.sessionId, error: err.message });
              logToFile(`Error storing session ${session.sessionId} for VLAN ${singleVlan}: ${err.message}`);  // Log error
            }
          }  
          vlanCounts[singleVlan] = countForVlan; // Store count for this VLAN
        } else {
          failedRecords.push({ vlan: singleVlan, error: 'Sessions are 0' });
          logToFile(`0 Sessions Found for vlan ${singleVlan}`);  // Log failure to retrieve sessions
        }

      } else {
        failedRecords.push({ vlan: singleVlan, error: 'Failed to retrieve sessions' });
        logToFile(`Failed to retrieve sessions for VLAN ${singleVlan}`);  // Log failure to retrieve sessions
      }
    }

    // Prepare response with counts for each VLAN and the total
    const totalRecords = Object.values(vlanCounts).reduce((acc, count) => acc + count, 0);
    
    if (failedRecords.length > 0) {
      response.setData({
        message: "Some sessions failed to store.",
        failedRecords,
        vlanCounts,
        totalRecords,
      });
    } else {
      response.setData({
        message: "All sessions stored successfully",
        vlanCounts,
        totalRecords,
      });
    }

    logToFile(`Final response: ${JSON.stringify(response)}`);  // Log final response

  } catch (error) {
    response.handleError(error, request);
    logToFile(`Error in processing request: ${error.message}`);  // Log any errors
  }

  return NextResponse.json(response, { status: response.statusCode });
}
