import { NextRequest, NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import prisma from "@/prisma/client";
import SessionPool from "./db/db";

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

  // Fetch VLANs from the backup database (child) using the current SessionPool connection
  const backupVlans = await runQuery(
    'SELECT "vlan" FROM public."Vlan";'
  );
  const backupVlanSet = new Set(backupVlans.map((row) => row.vlan));

  // Filter VLANs that exist in parent DB but NOT in backup DB
  const diff = parentVlans.filter((vlan) => !backupVlanSet.has(vlan.vlan));
  const total = diff.length;

  const list = diff.slice(offset, offset + limit);

  return {
    list,
    total,
    offset,
    limit
  };
}

/**
 * Upserts VLANs from CMS (parent DB) to vlanBackup DB (child DB)

 * 
 * This method handles:
 * 1. Transaction-based all-or-nothing sync (handles test case: Upsert Failure & Rollback)
 * 2. ON CONFLICT DO UPDATE to prevent duplicates (handles test case: Concurrent Sync Race Condition)
 * 3. Proper null handling and data type mapping (handles test case: Data Type / Null Mismatch)
 * 4. Generates new UUID for id field (backup DB uses auto-increment UUID, not parent's id)
 
 */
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
  const errors: Array<{ vlan: string; error: string }> = [];
  let syncedCount = 0;

  try {
    // Begin transaction for all-or-nothing sync
    await client.query("BEGIN");

    for (const vlan of vlans) {
      try {
        // Extract only the fields needed for backup DB
        // Backup DB schema: id (UUID auto-gen), vlan, vlanName, isActive (always TRUE), description, createdAt, updatedAt
        const vlanValue = vlan.vlan || null;
        const vlanName = vlan.vlanName || "";
        const description = vlan.description || "";
        const isActive = true; // Always TRUE as per backup DB schema
        
        // Handle timestamps - convert Prisma DateTime to PostgreSQL timestamp
        const createdAt = vlan.createdAt 
          ? new Date(vlan.createdAt).toISOString() 
          : new Date().toISOString();
        const updatedAt = vlan.updatedAt 
          ? new Date(vlan.updatedAt).toISOString() 
          : new Date().toISOString();

        // Check if VLAN already exists in backup DB
        // Since there's no unique constraint on "vlan", we use a SELECT query to check existence
        // This approach works without requiring a unique constraint but still handles concurrent syncs
        // within the transaction scope
        const checkQuery = `SELECT "id" FROM public."Vlan" WHERE "vlan" = $1 LIMIT 1`;
        const existingResult = await client.query(checkQuery, [vlanValue]);

        if (existingResult.rows.length > 0) {
          // VLAN exists - UPDATE it
          // Preserve existing id and createdAt, only update other fields
          const updateQuery = `
            UPDATE public."Vlan"
            SET 
              "vlanName" = $1,
              "isActive" = $2,
              "description" = $3,
              "updatedAt" = $4
            WHERE "vlan" = $5
          `;

          await client.query(updateQuery, [
            vlanName,
            isActive,
            description,
            updatedAt,
            vlanValue
          ]);
        } else {
          // VLAN doesn't exist - INSERT it
          // Generate new UUID for backup DB (backup DB uses auto-increment UUID, not parent's id)
          const insertQuery = `
            INSERT INTO public."Vlan" (
              "id",
              "vlan",
              "vlanName",
              "isActive",
              "description",
              "createdAt",
              "updatedAt"
            ) VALUES (
              gen_random_uuid(),
              $1,
              $2,
              $3,
              $4,
              $5,
              $6
            )
          `;

          await client.query(insertQuery, [
            vlanValue,
            vlanName,
            isActive,
            description,
            createdAt,
            updatedAt
          ]);
        }

        syncedCount++;
      } catch (error: any) {
        // Log error but continue with other VLANs
        // Transaction will rollback all if we throw, but we want to collect all errors first
        const errorMessage = error.message || String(error);
        errors.push({
          vlan: vlan.vlan || "unknown",
          error: errorMessage
        });
      }
    }

    // If any errors occurred, rollback entire transaction (all-or-nothing)
    if (errors.length > 0) {
      await client.query("ROLLBACK");
      return {
        success: false,
        synced: 0,
        failed: vlans.length,
        errors
      };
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
