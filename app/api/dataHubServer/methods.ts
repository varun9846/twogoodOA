import { NextRequest, NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import prisma from "@/prisma/client";
import SessionPool from "./db/db";
import { randomUUID } from "crypto";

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
        SUM(COALESCE(se.upload_bytes, 0))   / (1024.0 * 1024 * 1024) AS upload_gb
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

// LoggedIn Users
export async function getLoggedInUsersByVlanAndDateRange(vlanId, from, to) {
  const query = `
    SELECT
        se.vlan AS vlan,
        v."vlanName" AS vlanName,
      count(se."session_id") as LoggedInUsers,
      SUM(COALESCE(se.download_bytes, 0)) / (1024.0 * 1024 * 1024) AS download,
      SUM(COALESCE(se.upload_bytes, 0))   / (1024.0 * 1024 * 1024) AS upload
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

/**
 * Fetch ALL VLANs from CMS (parent DB) with optional keyword filtering.
 *
 * Used by the Sync API so that existing VLANs in sessions DB also get updated
 * (e.g. vlanName/description changed in Vlan Management screen).
 */
export async function SyncAllCmsVlans(params: { keyword?: string }) {
  const { keyword = "" } = params;

  const where: Prisma.VlanWhereInput =
    keyword && keyword.length > 0
      ? {
          OR: [
            { vlan: { contains: keyword, mode: "insensitive" } },
            { vlanName: { contains: keyword, mode: "insensitive" } }
          ]
        }
      : {};

  return await prisma.vlan.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      cp: true,
      site: true,
      plans: true
    }
  });
}


export async function getSessionsVlansQueryAll(params: {
  keyword?: string;
  page: number;
  pageSize: number;
  lastId?: number; // For keyset pagination
}) {
  const { keyword = "", page, pageSize, lastId } = params;
  const limit = pageSize;
  const offset = page * pageSize;

  // Build WHERE clause for sessions DB (backup) using vlan / vlanName
  let whereClause = "";
  if (keyword && keyword.length > 0) {
    whereClause = `WHERE ("vlan" ILIKE '%${keyword}%' OR "vlanName" ILIKE '%${keyword}%')`;
  }

  // Add keyset pagination condition if lastId is provided
  if (lastId) {
    whereClause += whereClause ? ` AND "id" < ${lastId}` : `WHERE "id" < ${lastId}`;
  }

  const paginationClause = lastId ? "" : `OFFSET ${offset}`;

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
    ${whereClause}
    ORDER BY "id" DESC
    ${paginationClause}
    LIMIT ${limit};
  `;

  const totalQuery = `
    SELECT COUNT(*)::int AS total
    FROM public."Vlan"
    ${whereClause.replace(/\sAND\s"id"\s<\s\d+/g, '')};
  `;

  const [list, totalResult] = await Promise.all([
    runQuery(listQuery),
    runQuery(totalQuery),
  ]);

  const total = totalResult?.[0]?.total ?? 0;

  return { list, total, limit, offset };
}



export async function getCmsVlansNotInBackup(params: {
  keyword?: string;
  page: number;
  pageSize: number;
}) {
  const { keyword = "", page, pageSize } = params;
  const offset = page * pageSize;
  const limit = pageSize;

  // Fetch all VLANs from the parent (Prisma) database with optional keyword search
  const where: Prisma.VlanWhereInput =
    keyword && keyword.length > 0
      ? {
          OR: [
            { vlan: { contains: keyword, mode: "insensitive" } },
            { vlanName: { contains: keyword, mode: "insensitive" } }
          ]
        }
      : {};

  const parentVlans = await prisma.vlan.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      cp: true,
      site: true,
      plans: true
    }
  });

  // Fetch VLAN ids from sessions DB (backup) using the stable key `vlan_db1_id`.
  // We must NOT use `vlan` for matching because it can change in LIVE/CMS.
  const backupRows = await runQuery(
    'SELECT "vlan_db1_id" FROM public."Vlan" WHERE "vlan_db1_id" IS NOT NULL;'
  );
  const backupIdSet = new Set(backupRows.map((row) => row.vlan_db1_id));

  // Filter VLANs that exist in CMS but NOT in sessions DB (by CMS id)
  const diff = parentVlans.filter((v) => !backupIdSet.has(v.id));
  const total = diff.length;

  const list = diff.slice(offset, offset + limit);

  return {
    list,
    total,
    offset,
    limit
  };
}


export async function upsertVlansToBackup(vlans: any[]) {
  if (!vlans || vlans.length === 0) {
    return {
      success: true,
      synced: 0,
      failed: 0,
      errors: []
    };
  }

  const client = await SessionPool.connect();
  let syncedCount = 0;

  try {
    await client.query("BEGIN");

    for (const vlan of vlans) {
   
      const vlanDb1Id: string | null = vlan?.id || null; // CMS id (stable upsert key)
      const vlanValue: string | null = vlan?.vlan || null; // can change; do NOT use for matching
      const vlanName: string = vlan?.vlanName || "";
      const description: string = vlan?.description || "";
      const isActive = true; // always TRUE as per requirement

      const createdAt = vlan?.createdAt
        ? new Date(vlan.createdAt).toISOString()
        : new Date().toISOString();
      const updatedAt = vlan?.updatedAt
        ? new Date(vlan.updatedAt).toISOString()
        : new Date().toISOString();

      if (!vlanDb1Id) {
        throw new Error("CMS VLAN id is missing (required for vlan_db1_id upsert key)");
      }
      if (!vlanValue) {
        throw new Error("VLAN value is missing in CMS record");
      }

      // Concurrency safety (testcase #1):
      // Lock per CMS VLAN id (vlan_db1_id) inside this transaction to prevent duplicates.
      await client.query('SELECT pg_advisory_xact_lock(hashtext($1));', [vlanDb1Id]);

      // Update first (match ONLY by vlan_db1_id; never by vlan)
      const updateResult = await client.query(
        `
          UPDATE public."Vlan"
          SET
            "vlan" = $1,
            "vlanName" = $2,
            "description" = $3,
            "isActive" = $4,
            "updatedAt" = $5,
            "vlan_db1_id" = $6
          WHERE
            "vlan_db1_id" = $6
        `,
        [vlanValue, vlanName, description, isActive, updatedAt, vlanDb1Id]
      );

      if (updateResult.rowCount === 0) {
        // Insert new row into sessions DB
        await client.query(
          `
            INSERT INTO public."Vlan" (
              "id",
              "vlan",
              "vlanName",
              "isActive",
              "description",
              "createdAt",
              "updatedAt",
              "vlan_db1_id"
            ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
          `,
          [
            randomUUID(),
            vlanValue,
            vlanName,
            isActive,
            description,
            createdAt,
            updatedAt,
            vlanDb1Id
          ]
        );
      }

      syncedCount++;
    }

    // Commit transaction if all succeeded
    await client.query("COMMIT");

    return {
      success: true,
      synced: syncedCount,
      failed: 0,
      errors: []
    };
  } catch (error: any) {
    // Rollback on any unexpected error
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Error during rollback:", rollbackError);
    }

    return {
      success: false,
      synced: 0,
      failed: vlans.length,
      errors: [{
        vlan: "transaction",
        error: error.message || String(error)
      }]
    };
  } finally {
    client.release();
  }
}

async function runQuery(query) {
  const client = await SessionPool.connect();
  const result = await client.query(query);
  const data = result.rows;
  client.release();
  return data;
}
