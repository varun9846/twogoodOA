// /lib/exportWorker.ts
import path from "path";
import { createObjectCsvWriter } from "csv-writer";
import { Status } from "@prisma/client";
import { getSessions } from "@/app/api/ASPHelper/Apis";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import { count } from "console";
import { bytesToHumanReadable, formatDuration, StopError } from "@/app/core/utils/utils";
import moment from "moment";
import { getVlanNames } from "@/app/api/repository/vlan";

export async function spawnExportJob(taskId: string, userId: string, params: object) {
  (async () => {

    try {

        await connectMysql();
        const pageSize = 1000;
        let page = 0;
        let total = 0;
        let exported = 0;
        const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

        const EXPORT_DIR = process.env.EXPORT_DIR;
        const EXPORT_DOWNLAOD_URL = process.env.EXPORT_DOWNLAOD_URL;
        if (!EXPORT_DIR) throw new StopError("EXPORT_DIR env variable is not set!");
        if (!EXPORT_DOWNLAOD_URL) throw new StopError("EXPORT_DOWNLAOD_URL env variable is not set!");

        const FILE_NAME = `${userId}_${taskId}.csv`;
        const EXPORT_DOWNLAOD_URL_FILE_NAME = EXPORT_DOWNLAOD_URL + FILE_NAME;
        const outputPath = path.join(EXPORT_DIR, FILE_NAME)

        console.log("Exporting Started Task id:"+taskId, {userId, ...params});

        await db.exportJobs.update({
        where: { id: taskId },
        data: {
            status: Status.in_progress,
            filePath: EXPORT_DOWNLAOD_URL_FILE_NAME
        },
        });

        // Define the CSV writer configuration
        const csvWriter = createObjectCsvWriter({
            path: outputPath,
            header: [
                { id: 'Sr', title: '#' },
                { id: 'localId', title: 'User Id' },
                { id: 'vlan', title: 'VLAN' },
                { id: 'vlanName', title: 'VLAN Name' },
                { id: 'duration', title: 'Duration' },
                { id: 'macAddress', title: 'MAC Address' },
                { id: 'ipAddress', title: 'IP Address' },
                { id: 'device', title: 'Device' },
                { id: 'os', title: 'OS' },
                { id: 'browser', title: 'Browser' },
                { id: 'terminateCause', title: 'Terminate Cause' },
                { id: 'sessionStartDatetimeLocal', title: 'Start Date (Local)' },
                { id: 'sessionStopDatetime', title: 'Stop Date (UTC)' },
                { id: 'sessionUpdatedDatetime', title: 'Updated At (UTC)' },
                { id: 'download', title: 'Download' },
                { id: 'upload', title: 'Upload' },
            ],
            append: false,
        });

        let isFirstBatch = true;

        const vlanMap = await getVlanNames(); // Get the vlan-to-vlanName map

        let rowIndex = 0;
        while (true) {
            const data = await getSessions({
                page,
                limit: pageSize,
                ...params
            }, "all");
            if (!data || data.result !== "ok") {
                throw new StopError("ASP API Error While exporting. "+(data && JSON.stringify(data)));
            };

            if (isFirstBatch) {
                total = Number(data.count);

                if (total == 0 || isNaN(total)) {
                    console.log("Total "+total+" no records found while exporting sessions task id:"+taskId);
                    await db.exportJobs.update({
                        where: { id: taskId },
                        data: {
                            status: Status.failed,
                            errorMessage: "No Records found",
                            finishedAt: new Date(), // ✅ Native JS Date
                        }
                    });

                    total = 0;
                }
                await db.exportJobs.update({
                    where: { id: taskId },
                    data: { total }
                });
                isFirstBatch = false;
            }

            const sessions = data.data.session;

            // Write records to CSV, applying the same formatting as on the frontend
            await csvWriter.writeRecords(
                sessions.map((s) => ({
                    Sr: ++rowIndex, // If you need pagination offset
                    localId: s.localId || "", // User ID or Local ID
                    vlan: s.vlan,
                    vlanName: vlanMap[s.vlan] || "", // Use the vlanMap to get the vlanName
                    duration: formatDuration(s.duration),
                    macAddress: s.macAddress,
                    ipAddress: s.ipAddress,
                    device: s.device,
                    os: s.os,
                    browser: s.browser,
                    terminateCause: s.terminateCause,
                    sessionStartDatetimeLocal: s.sessionStartDatetimeLocal?.date
                        ? moment(s.sessionStartDatetimeLocal.date).format("YYYY-MM-DD HH:mm:ss")
                        : "",
                    sessionStopDatetime: s.sessionStopDatetime?.timestamp
                        ? moment.unix(s.sessionStopDatetime.timestamp).utc().format("YYYY-MM-DD HH:mm:ss")
                        : "",
                    sessionUpdatedDatetime: s.sessionUpdatedDatetime?.timestamp
                        ? moment.unix(s.sessionUpdatedDatetime.timestamp).utc().format("YYYY-MM-DD HH:mm:ss")
                        : "",
                    download: bytesToHumanReadable(s.download),
                    upload: bytesToHumanReadable(s.upload),
                }))
            );

            exported += sessions.length;

            await db.exportJobs.update({
                where: { id: taskId },
                data: { exported }
            });

            if (data.data.session.length < pageSize) break;

            page++;
            await delay(2000); // 2s delay between batches
        }

        await db.exportJobs.update({
            where: { id: taskId },
            data: {
                status: Status.completed,
                finishedAt: new Date(), // ✅ Native JS Date
            },
        });

        console.log("Exporting Session Completed task id:"+taskId);


    } catch (err) {

        console.log("Error while exporting sessions task id:"+taskId, err);

        await db.exportJobs.update({
            where: { id: taskId },
            data: {
                status: Status.failed,
                errorMessage: err.message,
                finishedAt: new Date(), // ✅ Native JS Date
            }
        });

    } finally {
        await db.$disconnect();
    }

  })();
}