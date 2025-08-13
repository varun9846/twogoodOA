//// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { getSessions } from "@/app/api/ASPHelper/Apis";
import {
  AccountExportSchema,
  ExtendedSessionSearchSchema,
} from "@/app/core/models/schemas";
import ResponseDTO from "@/app/api/_dto/api/response";
import { spawnExportJob } from "../exportWorker";
import { ExportType, Status } from "@prisma/client";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { StopError } from "@/app/core/utils/utils";
import moment from "moment";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    await connectMysql();
    const requestBody = AccountExportSchema.parse(await request.json());

    const {
      dateRange,
      plan,
      userId,
      vlan,
      site: siteInput,
      cronSchedule,
    } = requestBody;

    let site = null;
    if (siteInput) {
      site = await db.sites.findFirst({ where: { id: siteInput.id } });
      if (!site || !site.url) {
        throw new StopError(
          "Error: No Site found or URL not defined for id " + siteInput.id
        );
      }
    } else if (vlan) {
      const vlanExist = await db.vlan.findFirst({
        where: { id: vlan.id },
        include: { site: true },
      });

      if (!vlanExist || !vlanExist.site || !vlanExist.site.url) {
        throw new StopError(
          "Error: No Vlan or No Site Defined for Vlan found or URL not defined"
        );
      }

      site = vlanExist.site;
    } else {
      throw new StopError("Either site or vlan must be provided.");
    }

    const reqBody: any = {};

    // Handle time range (either by cronSchedule or manual dateRange)
    let startDate: string, endDate: string;

    if (cronSchedule) {
      const now = moment();
      switch (cronSchedule.type) {
        case "hourly":
          startDate = now.clone().subtract(1, "hours").format("YYYY-MM-DD HH:mm");
          endDate = now.format("YYYY-MM-DD HH:mm");
          break;
        case "daily":
          startDate = now.clone().subtract(24, "hours").format("YYYY-MM-DD HH:mm");
          endDate = now.format("YYYY-MM-DD HH:mm");
          break;
        case "weekly":
          startDate = now.clone().subtract(7, "days").format("YYYY-MM-DD HH:mm");
          endDate = now.format("YYYY-MM-DD HH:mm");
          break;
        case "monthly":
          startDate = now.clone().subtract(30, "days").format("YYYY-MM-DD HH:mm");
          endDate = now.format("YYYY-MM-DD HH:mm");
          break;
        case "interval":
          const minutes = cronSchedule.intervalMinutes || 30;
          startDate = now.clone().subtract(minutes, "minutes").format("YYYY-MM-DD HH:mm");
          endDate = now.format("YYYY-MM-DD HH:mm");
          break;
        default:
          throw new StopError("Invalid cronSchedule type provided.");
      }

      reqBody.created_start = startDate;
      reqBody.created_end = endDate;
    } else if (dateRange?.startDate && dateRange?.endDate) {
      reqBody.created_start = dateRange.startDate + " 00:00";
      reqBody.created_end = dateRange.endDate + " 23:59";
    } else {
      throw new StopError(
        "Either cronSchedule or valid dateRange must be provided."
      );
    }

    // Additional filters
    if (plan?.label) reqBody.plan_name = plan.label;
    if (userId) reqBody.description = userId;

    const getExportName = (cronSchedule, dateRange) => {
      if (dateRange?.startDate && dateRange?.endDate) {
        // manual date range provided
        return "Accounts_Export";
      }

      if (!cronSchedule || !cronSchedule.type) {
        // no schedule info
        return "Accounts_Export";
      }

      const capitalizedType =
        cronSchedule.type.charAt(0).toUpperCase() + cronSchedule.type.slice(1);

      return `${capitalizedType}_Accounts_Export`;
    };

    // Compose description based on priority: plan & vlan if given, else site
    let description = "";
    if (plan && vlan) {
      description = `Export for Plan: ${plan.label}, VLAN: ${vlan.id} from ${reqBody.created_start} to ${reqBody.created_end}`;
    } else if (site) {
      description = `Export for Site: ${site.name} from ${reqBody.created_start} to ${reqBody.created_end}`;
    }

    const task = await db.exportJobs.create({
      data: {
        userId,
        status: Status.pending,
        type: ExportType.session_csv,
        name: getExportName(cronSchedule, dateRange),
        description,
      },
    });

    // Launch the export job directly here (no separate function)
    // Make sure spawnExportJob is defined and works with these parameters
    await spawnExportJob(task.id, userId, reqBody);

    response.setData({ success: true, taskId: task.id });
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}



