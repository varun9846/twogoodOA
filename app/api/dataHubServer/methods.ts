import { NextRequest, NextResponse } from "next/server";
import SessionPool from "./db/db";

export async function getSessionsByDateAndVlan(vlanId, from, to) {
  const query = `
            SELECT
                COUNT(se."sessionId") AS total_sessions,
                SUM(
                    CASE 
                        WHEN se.download ~ '^[0-9]+$' 
                        THEN se.download::numeric 
                        ELSE 0 
                    END
                ) / 1024 AS total_download_kb,
                SUM(
                    CASE 
                        WHEN se.upload ~ '^[0-9]+$' 
                        THEN se.upload::numeric 
                        ELSE 0 
                    END
                ) / 1024 AS total_upload_kb
            FROM 
                public."Session" AS se
            WHERE 
                se."sessionStartDatetime" BETWEEN '${from}' AND '${to}'
                AND se.vlan IN ('${vlanId}'); 
            `;

  return await runQuery(query);
}

export async function dataConsumptionByDayByRangeByVlan(vlanId, from, to) {
  const query = `
            SELECT
                TO_CHAR(se."sessionStartDatetime", 'Mon DD') AS day_label,
                SUM(
                    CASE
                        WHEN se.download ~ '^[0-9]+$'
                        THEN se.download::numeric
                        ELSE 0
                    END
                ) / (1024 * 1024) AS download_gb,
                SUM(
                    CASE
                        WHEN se.upload ~ '^[0-9]+$'
                        THEN se.upload::numeric
                        ELSE 0
                    END
                ) / (1024 * 1024) AS upload_gb
            FROM
                public."Session" AS se
            WHERE
                se."sessionStartDatetime" BETWEEN '${from}' AND '${to}'
                AND se.vlan IN ('${vlanId}')
            GROUP BY
                TO_CHAR(se."sessionStartDatetime", 'Mon DD')
            ORDER BY
                MIN(se."sessionStartDatetime");         
            `;

  console.log(query);

  return await runQuery(query);
}

async function runQuery(query) {
  const client = await SessionPool.connect();
  console.log("---Datahub Query Running");
  const result = await client.query(query);
  console.log("---Datahub Query Run Complete");
  const data = result.rows;
  client.release();
  return data;
}
