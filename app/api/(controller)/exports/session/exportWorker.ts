// /lib/exportWorker.ts
import path from "path";
import { createObjectCsvWriter } from "csv-writer";
import { Status } from "@prisma/client";
import { getSessions } from "@/app/api/ASPHelper/Apis";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import { count } from "console";

export async function spawnExportJob(taskId: string, userId: string, fromDate: string, toDate: string) {
  (async () => {

    try {

        await connectMysql();
        const pageSize = 1000;
        let page = 1;
        let total = 0;
        let exported = 0;
        const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
        const EXPORT_DIR = process.env.EXPORT_DIR;
        if (!EXPORT_DIR) throw new Error("EXPORT_DIR env variable is not set!");
        const outputPath = path.join(EXPORT_DIR, `${userId}_${taskId}.csv`)

        console.log("Exporting Started Task id:"+taskId);

        await db.exportJobs.update({
        where: { id: taskId },
        data: {
            status: Status.in_progress,
            filePath: outputPath
        },
        });

        const csvWriter = createObjectCsvWriter({
        path: outputPath,
        header: [
            { id: 'sessionId', title: 'Session ID' },
            { id: 'vlan', title: 'VLAN' },
            { id: 'duration', title: 'Duration' },
            { id: 'macAddress', title: 'MAC Address' },
            { id: 'ipAddress', title: 'IP Address' },
            { id: 'device', title: 'Device' },
            { id: 'os', title: 'OS' },
            { id: 'browser', title: 'Browser' },
            { id: 'terminateCause', title: 'Terminate Cause' },
            { id: 'sessionStartDatetimeLocal', title: 'Session Start' }
        ],
        append: false,
        });

        let isFirstBatch = true;

        while (true) {
            const data = await getSessions({
                page,
                limit: pageSize,
                sessionStartDateTimeStart: fromDate,
                sessionStopDateTimeStart: fromDate,
                sessionStartDateTimeEnd: toDate,
                sessionStopDateTimeEnd: toDate,
            }, "all");

            if (!data || data.result !== "ok" || !data.data.session.length) break;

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

            await csvWriter.writeRecords(
                sessions.map(s => ({
                sessionId: s.sessionId,
                vlan: s.vlan,
                duration: s.duration,
                macAddress: s.macAddress,
                ipAddress: s.ipAddress,
                device: s.device,
                os: s.os,
                browser: s.browser,
                terminateCause: s.terminateCause,
                sessionStartDatetimeLocal: s.sessionStartDatetimeLocal?.date ?? "",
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