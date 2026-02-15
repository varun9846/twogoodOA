// /lib/exportWorker.ts
import path from "path";
import { createObjectCsvWriter } from "csv-writer";
import { Status } from "@prisma/client";
import { getSessions } from "@/app/api/ASPHelper/Apis";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { count } from "console";
import {
  bytesToHumanReadable,
  formatDuration,
  StopError
} from "@/app/core/utils/utils";
import moment from "moment";
import { getVlanNames } from "@/app/api/repository/vlan";
import getAccountsFromVSG from "../../vsg/accounts/queryAll/getAccountsFromVSG";

export async function spawnExportJob(
  taskId: string,
  userId: string,
  params: any
) {
  (async () => {
    try {
      await connectMysql();

      const EXPORT_DIR = process.env.EXPORT_DIR;
      const EXPORT_DOWNLAOD_URL = process.env.EXPORT_DOWNLAOD_URL;
      if (!EXPORT_DIR)
        throw new StopError("EXPORT_DIR env variable is not set!");
      if (!EXPORT_DOWNLAOD_URL)
        throw new StopError("EXPORT_DOWNLAOD_URL env variable is not set!");

      const FILE_NAME = `${userId}_${taskId}.csv`;
      const EXPORT_DOWNLAOD_URL_FILE_NAME = EXPORT_DOWNLAOD_URL + FILE_NAME;
      const outputPath = path.join(EXPORT_DIR, FILE_NAME);

      console.log("Exporting Started Task id:" + taskId, { userId, ...params });

      await db.exportJobs.update({
        where: { id: taskId },
        data: {
          status: Status.in_progress,
          filePath: EXPORT_DOWNLAOD_URL_FILE_NAME
        }
      });

      const csvWriter = createObjectCsvWriter({
        path: outputPath,
        header: [
          { id: "Sr", title: "#" },
          { id: "localId", title: "User Id" },
          { id: "vlan", title: "VLAN" },
          { id: "vlanName", title: "VLAN Name" },
          { id: "duration", title: "Duration" },
          { id: "macAddress", title: "MAC Address" },
          { id: "ipAddress", title: "IP Address" },
          { id: "device", title: "Device" },
          { id: "os", title: "OS" },
          { id: "browser", title: "Browser" },
          { id: "terminateCause", title: "Terminate Cause" },
          { id: "sessionStartDatetimeLocal", title: "Start Date (Local)" },
          { id: "sessionStopDatetime", title: "Stop Date (UTC)" },
          { id: "sessionUpdatedDatetime", title: "Updated At (UTC)" },
          { id: "download", title: "Download" },
          { id: "upload", title: "Upload" }
        ],
        append: false
      });

      const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));
      const vlanMap = await getVlanNames();
      let rowIndex = 0;
      let exported = 0;
      let total = 0;

      const from = moment(params.sessionStartDateTimeStart);
      const to = moment(params.sessionStartDateTimeEnd);
      const diffDays = to.diff(from, "days");
      const diffHours = to.diff(from, "hours");

      const isByDays = diffDays >= 1;
      const chunks = [];

      if (isByDays) {
        for (let d = 0; d <= diffDays; d++) {
          const chunkStart =
            from.clone().add(d, "days").format("YYYY-MM-DD") + " 00:00";
          const chunkEnd =
            from.clone().add(d, "days").format("YYYY-MM-DD") + " 23:59";
          chunks.push({ start: chunkStart, end: chunkEnd });
        }
      } else {
        for (let h = 0; h <= diffHours; h++) {
          const chunkStart = from
            .clone()
            .add(h, "hours")
            .format("YYYY-MM-DD HH:00");
          const chunkEnd = from
            .clone()
            .add(h, "hours")
            .format("YYYY-MM-DD HH:59");
          chunks.push({ start: chunkStart, end: chunkEnd });
        }
      }

      let isFirstBatch = true;

      for (const chunk of chunks) {
        const data = await getSessions(
          {
            ...params,
            sessionStartDateTimeStart: chunk.start,
            sessionStartDateTimeEnd: chunk.end,
            sessionStopDateTimeStart: chunk.start,
            sessionStopDateTimeEnd: chunk.end
          },
          "all"
        );

        if (!data || data.result !== "ok") {
          throw new StopError(
            "ASP API Error While exporting. " + (data && JSON.stringify(data))
          );
        }

        if (isFirstBatch) {
          total = Number(data.count);

          if (total === 0 || isNaN(total)) {
            console.log(
              "Total " +
                total +
                " no records found while exporting sessions task id:" +
                taskId
            );
            await db.exportJobs.update({
              where: { id: taskId },
              data: {
                status: Status.failed,
                errorMessage: "No Records found",
                finishedAt: new Date()
              }
            });
            return;
          }

          await db.exportJobs.update({
            where: { id: taskId },
            data: { total }
          });
          isFirstBatch = false;
        }

        const sessions = data.data.session;

        await csvWriter.writeRecords(
          sessions.map((s) => ({
            Sr: ++rowIndex,
            localId: s.localId || "",
            vlan: s.vlan,
            vlanName: vlanMap[s.vlan] || "",
            duration: formatDuration(s.duration),
            macAddress: s.macAddress,
            ipAddress: s.ipAddress,
            device: s.device,
            os: s.os,
            browser: s.browser,
            terminateCause: s.terminateCause,
            sessionStartDatetimeLocal: s.sessionStartDatetimeLocal?.date
              ? moment(s.sessionStartDatetimeLocal.date).format(
                  "YYYY-MM-DD HH:mm:ss"
                )
              : "",
            sessionStopDatetime: s.sessionStopDatetime?.timestamp
              ? moment
                  .unix(s.sessionStopDatetime.timestamp)
                  .utc()
                  .format("YYYY-MM-DD HH:mm:ss")
              : "",
            sessionUpdatedDatetime: s.sessionUpdatedDatetime?.timestamp
              ? moment
                  .unix(s.sessionUpdatedDatetime.timestamp)
                  .utc()
                  .format("YYYY-MM-DD HH:mm:ss")
              : "",
            download: bytesToHumanReadable(s.download),
            upload: bytesToHumanReadable(s.upload)
          }))
        );

        exported += sessions.length;

        await db.exportJobs.update({
          where: { id: taskId },
          data: { exported }
        });

        await delay(2000);
      }

      await db.exportJobs.update({
        where: { id: taskId },
        data: {
          status: Status.completed,
          finishedAt: new Date()
        }
      });

      console.log("Exporting Session Completed task id:" + taskId);
    } catch (err: any) {
      console.log("Error while exporting sessions task id:" + taskId, err);

      await db.exportJobs.update({
        where: { id: taskId },
        data: {
          status: Status.failed,
          errorMessage: err.message,
          finishedAt: new Date()
        }
      });
    } finally {
      await db.$disconnect();
    }
  })();
}
