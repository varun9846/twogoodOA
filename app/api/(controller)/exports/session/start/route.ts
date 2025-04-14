// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { getSessions } from "@/app/api/ASPHelper/Apis";
import { ExtendedSessionSearchSchema } from "@/app/core/models/schemas";
import ResponseDTO from "@/app/api/_dto/api/response";
import { spawnExportJob } from "../exportWorker";
import { ExportType, Status } from "@prisma/client";
import {connectMysql, db} from "@/app/db/prisma/mysql";

const moment = require('moment');

export async function POST( request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    await connectMysql();
    const requestBody = ExtendedSessionSearchSchema.parse(await request.json());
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
      localId,
      name,
      userId,
      description

    } = requestBody;

    const params = {
      page,
      limit: pageSize,
      sessionStartDateTimeStart: fromDate,
      sessionStopDateTimeStart: fromDate,
      sessionStartDateTimeEnd: toDate,
      sessionStopDateTimeEnd: toDate,
      ...(ipAddress?.length && { ipAddress }),
      ...(macAddress?.length && { macAddress }),
      ...(os?.length && { os }),
      ...(source?.length && { source }),
      ...(vlan?.length && { vlan }),
      ...(localId?.length && { localId }),
    };

    const task = await db.exportJobs.create({
      data: {
        userId,
        status: Status.pending,
        type: ExportType.session_csv,
        name: name,
        description: description
      },
    });

    // Start background export
    spawnExportJob(task.id, userId, fromDate, toDate);

    response.setData({ success: true, taskId: task.id });

  } catch (error) {
      response.handleError(error, request);
      console.log(error);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}