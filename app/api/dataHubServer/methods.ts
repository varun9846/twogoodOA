import { NextRequest, NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import prisma from "@/prisma/client";
import SessionPool from "./db/db";
import { randomUUID } from "crypto";



// IMPORTANT NOTE-- DB migration (run once on vlanSyncDb)
// CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS vlan_vlan_db1_id_uq
// ON public."Vlan" ("vlan_db1_id");

export async function testTimeZones(from, to) {
    const query = `
            select ('${from}+4' AT TIME ZONE 'UTC')::text as from, ('${to}+4' AT TIME ZONE 'UTC')::text as to
            `;

    console.log("in Test time zones");
    console.log(query);

    return await runQuery(query);
}

export async function getSessionsByDateAndVlan(vlanId, from, to) {
    const query = `
            SELECT
                COUNT(se."session_id") AS total_sessions,
                SUM(COALESCE(se.download_bytes, 0)) / (1024.0 * 1024 * 1024) AS total_download_gb,
                SUM(COALESCE(se.upload_bytes, 0))   / (1024.0 * 1024 * 1024) AS total_upload_gb
            FROM
                public."session" AS se
            WHERE
                se.session_start >= ('${from}'::timestamp AT TIME ZONE 'Asia/Muscat')
                AND se.session_start <  ('${to}'::timestamp AT TIME ZONE 'Asia/Muscat')
                AND se.vlan IN (${vlanId});
            `;

    console.log("in getSessionsByDateAndVlan");
    console.log(query);

    return await runQuery(query);
}

export async function dataConsumptionByDayByRangeByVlan(vlanId, from, to) {
    const query = `
            SELECT
                TO_CHAR( (se.session_start AT TIME ZONE 'Asia/Muscat') , 'Mon DD') AS day_label,
                SUM(COALESCE(se.download_bytes, 0)) / (1024.0 * 1024 * 1024) AS download_gb,
                SUM(COALESCE(se.upload_bytes, 0))   / (1024.0 * 1024 * 1024) AS upload_gb
            FROM
                public."session" AS se
            WHERE
                se.session_start >= ('${from}'::timestamp AT TIME ZONE 'Asia/Muscat')
                AND se.session_start < ('${to}'::timestamp AT TIME ZONE 'Asia/Muscat')
                AND se.vlan IN (${vlanId})
            GROUP BY
                TO_CHAR(se.session_start AT TIME ZONE 'Asia/Muscat', 'Mon DD')
            ORDER BY
                MIN(se.session_start AT TIME ZONE 'Asia/Muscat');
            `;

    return await runQuery(query);
}
// Session By Day Chart
export async function getDailySessionsByVlanAndDateRange(
    vlanId,
    from,
    to,
    groupByVlan = false
) {
    const query = `
    SELECT
        ${groupByVlan ? "se.vlan," : ""}
        DATE(se.session_start AT TIME ZONE 'Asia/Muscat') AS day_label,
        COUNT(se."session_id") AS sessions,
        SUM(COALESCE(se.download_bytes, 0)) / (1024.0 * 1024 * 1024) AS download_gb,
        SUM(COALESCE(se.upload_bytes, 0))   / (1024.0 * 1024 * 1024) AS upload_gb,
        SUM(COALESCE(se.download_bytes, 0) + COALESCE(se.upload_bytes, 0)) / (1024.0 * 1024 * 1024) AS total_gb,
        
        SUM( SUM(COALESCE(se.download_bytes, 0) + COALESCE(se.upload_bytes, 0))) 
        OVER(
          ${groupByVlan ? "PARTITION BY se.vlan" : ""}
          ORDER BY DATE(se.session_start AT TIME ZONE 'Asia/Muscat')
          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
          ) / (1024.0 * 1024 * 1024) AS cumulative_total_gb
         
    FROM public."session" AS se
    WHERE
        se.session_start >= ('${from}'::timestamp AT TIME ZONE 'Asia/Muscat')
        AND se.session_start <  ('${to}'::timestamp AT TIME ZONE 'Asia/Muscat')
        AND se.vlan IN (${vlanId})
    GROUP BY
        ${groupByVlan ? "se.vlan," : ""}
        DATE(se.session_start AT TIME ZONE 'Asia/Muscat')
    ORDER BY
        ${groupByVlan ? "se.vlan," : ""}
        day_label ASC;
  `;

    return await runQuery(query);
}

// Peak Hours Chart
export async function getPeakHoursByVlanAndDateRange(vlanId, from, to) {
    const query = `
        SELECT
        EXTRACT(HOUR FROM (se.session_start AT TIME ZONE 'Asia/Muscat')) AS hour_of_day,
        TO_CHAR(date_trunc('hour', se.session_start AT TIME ZONE 'Asia/Muscat'), 'HH12 AM') AS hod,
        COUNT(*) AS sessions,
        SUM(COALESCE(se.download_bytes, 0)) / (1024.0^3) AS download_gb,
        SUM(COALESCE(se.upload_bytes, 0)) / (1024.0^3) AS upload_gb
        FROM public."session" se
        WHERE
        se.vlan IN (${vlanId})
        AND se.session_start >= ('${from}'::timestamp AT TIME ZONE 'Asia/Muscat')
        AND se.session_start <  ('${to}'::timestamp AT TIME ZONE 'Asia/Muscat')
        GROUP BY 1,2
        ORDER BY 1;
    `;

    return await runQuery(query);
}

// New vs Return Chart
export async function getNewReturnByVlanAndDateRange(vlanId, from, to) {
    const query = `
    WITH user_sessions AS (
        SELECT
            SPLIT_PART("local_id", '_', 1) AS phone_number,
            COUNT(*) AS session_count
        FROM
            public."session"
        WHERE
            vlan IN (${vlanId})
            AND session_start >= ('${from}'::timestamp AT TIME ZONE 'Asia/Muscat')
            AND session_start <  ('${to}'::timestamp AT TIME ZONE 'Asia/Muscat')
        GROUP BY
            phone_number
    ),
    summary AS (
        SELECT
            SUM(session_count) AS total_sessions,
            COUNT(*) AS total_unique_users,
            SUM(CASE WHEN session_count = 1 THEN 1 ELSE 0 END) AS new_users,
            SUM(CASE WHEN session_count > 1 THEN 1 ELSE 0 END) AS returning_users,
            SUM(CASE WHEN session_count = 1 THEN session_count ELSE 0 END) AS new_sessions,
            SUM(CASE WHEN session_count > 1 THEN session_count ELSE 0 END) AS repeat_sessions
        FROM user_sessions
    )
    SELECT
        total_sessions,
        total_unique_users,
        new_users,
        returning_users,
        new_sessions,
        repeat_sessions,
        ROUND(new_users * 100.0 / total_unique_users, 2) AS new_user_percent,
        ROUND(returning_users * 100.0 / total_unique_users, 2) AS returning_user_percent,
        ROUND(new_sessions * 100.0 / total_sessions, 2) AS new_session_percent,
        ROUND(repeat_sessions * 100.0 / total_sessions, 2) AS repeat_session_percent
    FROM summary;
    `;

    return await runQuery(query);
}

// OS Analysis Chart
export async function getOSDataByVlanAndDateRange(vlanId, from, to) {
    const query = `
    SELECT
        os,
        COUNT(*) AS session_count,
    ROUND(
            COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (),
            2
        ) AS session_share_percent
    FROM
    public."session" AS se
    WHERE
        se.vlan IN (${vlanId})
        AND se.session_start >= ('${from}'::timestamp AT TIME ZONE 'Asia/Muscat')
        AND se.session_start <  ('${to}'::timestamp AT TIME ZONE 'Asia/Muscat')
    GROUP BY
        os
    ORDER BY
        session_count DESC;
    `;

    return await runQuery(query);
}

// Browser Analysis Chart
export async function getBrowserDataByVlanAndDateRange(vlanId, from, to) {
    const query = `
    SELECT
        browser,
        COUNT(*) AS session_count,
    ROUND(
            COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (),
            2
        ) AS session_share_percent
    FROM
    public."session" AS se
    WHERE
        se.vlan IN (${vlanId})
        AND se.session_start >= ('${from}'::timestamp AT TIME ZONE 'Asia/Muscat')
        AND se.session_start <  ('${to}'::timestamp AT TIME ZONE 'Asia/Muscat')

    GROUP BY
        browser
    ORDER BY
        session_count DESC;
    `;

    return await runQuery(query);
}

// Device Analysis Chart
export async function getDeviceDataByVlanAndDateRange(vlanId, from, to) {
    const query = `
    WITH total_sessions AS (
        SELECT COUNT(*) AS total
        FROM public."session"
        WHERE vlan IN (${vlanId})
        AND session_start >= ('${from}'::timestamp AT TIME ZONE 'Asia/Muscat')
        AND session_start <  ('${to}'::timestamp AT TIME ZONE 'Asia/Muscat')

    ),
    ranked_all AS (
        SELECT
            device,
            COUNT(*) AS session_count
        FROM public."session"
        WHERE vlan IN (${vlanId})
        AND session_start >= ('${from}'::timestamp AT TIME ZONE 'Asia/Muscat')
        AND session_start <  ('${to}'::timestamp AT TIME ZONE 'Asia/Muscat')

        GROUP BY device
        ORDER BY session_count DESC
    ),
    top_10 AS (
        SELECT * FROM ranked_all LIMIT 10
    ),
    others AS (
        SELECT 'Others' AS device, SUM(session_count) AS session_count
        FROM (SELECT * FROM ranked_all OFFSET 10) AS rest
    )
    SELECT
        device,
        session_count,
        ROUND(session_count * 100.0 / (SELECT total FROM total_sessions), 2) AS session_share_percent
    FROM top_10
    UNION ALL
    SELECT
        device,
        session_count,
        ROUND(session_count * 100.0 / (SELECT total FROM total_sessions), 2) AS session_share_percent
    FROM others
    ORDER BY session_count DESC;
    `;

    return await runQuery(query);
}

// Vlan Sync queries============================================================================================================


export async function getVlanSyncDbQueryAll(
  keyword: string | undefined,
  page: number,
  pageSize: number
) {
  const limit = pageSize;
  const offset = page * pageSize;

  const listQuery = `
    SELECT
      "id",
      "vlan",
      "vlanName",
      "isActive",
      "description",
      "createdAt",
      "updatedAt",
      "vlan_db1_id"
    FROM public."Vlan"
    WHERE
      ($1::text IS NULL OR
        ("vlan" ILIKE '%' || $1 || '%' OR "vlanName" ILIKE '%' || $1 || '%')
      )
    ORDER BY "vlan_db1_id" DESC
    LIMIT $2
    OFFSET $3;
  `;

  const rows = await runQuery(listQuery, [
    keyword?.trim() || null, // $1
    limit,                  // $2
    offset,                 // $3
  ]);

  const hasMoreQuery = `
    SELECT 1
    FROM public."Vlan"
    WHERE
      ($1::text IS NULL OR
        ("vlan" ILIKE '%' || $1 || '%' OR "vlanName" ILIKE '%' || $1 || '%')
      )
    ORDER BY "vlan_db1_id" DESC
    LIMIT 1
    OFFSET $2;
  `;

  const nextRow = await runQuery(hasMoreQuery, [
    keyword?.trim() || null,
    offset + limit,
  ]);

  const hasMore = nextRow.length > 0;

  return { list: rows, hasMore };
}
// UPSERT VLANS FROM CMS TO SYNC DB ============================================================================================

type Vlan = {
  id: string; // CUID
  vlan: string;
  vlanName?: string | null;
  description?: string | null;
  createdAt?: string | Date | null;
  updatedAt?: string | Date | null;
};

export async function upsertVlansInSyncDb(vlans: Vlan[]) {
  if (!vlans?.length) return { success: true, synced: 0 };

  const client = await SessionPool.connect();

  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL synchronous_commit = OFF"); // optional speed boost

    const vlanDb1Ids: string[] = [];
    const vlanValues: string[] = [];
    const vlanNames: string[] = [];
    const descriptions: string[] = [];
    const isActives: boolean[] = [];
    const createdAts: string[] = [];
    const updatedAts: string[] = [];

    for (const v of vlans) {
      if (!v?.id || !v?.vlan) continue;

      vlanDb1Ids.push(v.id);
      vlanValues.push(v.vlan);
      vlanNames.push(v.vlanName ?? "");
      descriptions.push(v.description ?? "");
      isActives.push(true);
      createdAts.push(v.createdAt ? new Date(v.createdAt).toISOString() : new Date().toISOString());
      updatedAts.push(v.updatedAt ? new Date(v.updatedAt).toISOString() : new Date().toISOString());
    }

    if (!vlanDb1Ids.length) {
      await client.query("ROLLBACK");
      return { success: false, synced: 0, error: "No valid rows to sync" };
    }

    const sql = `
      WITH incoming AS (
        SELECT *
        FROM unnest(
          $1::text[],        -- vlan_db1_id (CUID)
          $2::text[],        -- vlan
          $3::text[],        -- vlanName
          $4::text[],        -- description
          $5::boolean[],     -- isActive
          $6::timestamptz[], -- createdAt
          $7::timestamptz[]  -- updatedAt
        ) AS t(
          vlan_db1_id,
          vlan,
          vlanName,
          description,
          isActive,
          createdAt,
          updatedAt
        )
      )
      INSERT INTO public."Vlan" (
        "id",
        "vlan",
        "vlanName",
        "description",
        "isActive",
        "createdAt",
        "updatedAt",
        "vlan_db1_id"
      )
      SELECT
        gen_random_uuid(),
        i.vlan,
        i.vlanName,
        i.description,
        i.isActive,
        i.createdAt,
        i.updatedAt,
        i.vlan_db1_id
      FROM incoming i
      ON CONFLICT ("vlan_db1_id") DO UPDATE
      SET
        "vlan"        = EXCLUDED."vlan",
        "vlanName"    = EXCLUDED."vlanName",
        "description" = EXCLUDED."description",
        "isActive"    = EXCLUDED."isActive",
        "updatedAt"   = EXCLUDED."updatedAt"
      -- big win: skip rewriting identical rows
      WHERE
        public."Vlan"."vlan" IS DISTINCT FROM EXCLUDED."vlan"
        OR public."Vlan"."vlanName" IS DISTINCT FROM EXCLUDED."vlanName"
        OR public."Vlan"."description" IS DISTINCT FROM EXCLUDED."description"
        OR public."Vlan"."isActive" IS DISTINCT FROM EXCLUDED."isActive"
        OR public."Vlan"."updatedAt" IS DISTINCT FROM EXCLUDED."updatedAt";
    `;

    await client.query(sql, [
      vlanDb1Ids,
      vlanValues,
      vlanNames,
      descriptions,
      isActives,
      createdAts,
      updatedAts,
    ]);

    await client.query("COMMIT");
    return { success: true, synced: vlanDb1Ids.length };
  } catch (e: any) {
    await client.query("ROLLBACK");
    return { success: false, synced: 0, error: e?.message ?? String(e) };
  } finally {
    client.release();
  }
}





// LoggedIn Users============================================================================================================

export async function getLoggedInUsersByVlanAndDateRange(vlanId, from, to) {
    const query = `
    SELECT
        se.vlan AS vlan,
        v."vlanName" AS vlanName,
      count(se."session_id") as LoggedInUsers,
      MAX(se.session_start) AS last_login,
      COUNT(DISTINCT DATE(se.session_start)) AS login_days,
      SUM(COALESCE(se.download_bytes, 0)) / (1024.0 * 1024 * 1024) AS download,
      SUM(COALESCE(se.upload_bytes, 0))   / (1024.0 * 1024 * 1024) AS upload,
      SUM(COALESCE(se.download_bytes, 0) + COALESCE(se.upload_bytes, 0)) 
            / (1024.0 * 1024 * 1024) AS total_gb
    FROM
        public."session" AS se
    LEFT JOIN
        public."Vlan" AS v ON se.vlan = v.vlan
        WHERE se.vlan IN (${vlanId})
        AND se.session_start >= ('${from}'::timestamp AT TIME ZONE 'Asia/Muscat')
        AND se.session_start <  ('${to}'::timestamp AT TIME ZONE 'Asia/Muscat')

    GROUP BY
        se.vlan, v."vlanName"
    ORDER BY
        se.vlan;
    `;

    return await runQuery(query);
}



// async function runQuery(query) {
//     const client = await SessionPool.connect();
//     const result = await client.query(query);
//     const data = result.rows;
//     client.release();
//     return data;
// }

async function runQuery(query: string, params: any[] = []) {
  const client = await SessionPool.connect();
  try {
    const result = await client.query(query, params);
    const data=result.rows;
    return data;
  } finally {
    client.release();
  }
}
