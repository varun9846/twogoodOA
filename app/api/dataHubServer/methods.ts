import { NextRequest, NextResponse } from "next/server";
import SessionPool from "./db/db";

export async function testTimeZones(from) {
  const query = `
            select ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')::text as a, ('${from}' AT TIME ZONE 'Asia/Muscat')::text as b, ('${from}' AT TIME ZONE 'UTC')::text as c, ('${from}')::text as d
            `;

  console.log("in Test time zones");
  console.log(query);

  return await runQuery(query);
}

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
                ) / (1024 * 1024 * 1024) AS total_download_gb,
                SUM(
                    CASE
                        WHEN se.upload ~ '^[0-9]+$'
                        THEN se.upload::numeric
                        ELSE 0
                    END
                ) / (1024 * 1024 * 1024) AS total_upload_gb
            FROM
                public."Session" AS se
            WHERE
                se."sessionStartDatetime" BETWEEN
                ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
                AND
                ('${to}'   AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
                AND se.vlan IN (${vlanId});
            `;

  console.log("in getSessionsByDateAndVlan");
  console.log(query);

  return await runQuery(query);
}

export async function dataConsumptionByDayByRangeByVlan(vlanId, from, to) {
  const query = `
            SELECT
                TO_CHAR( ((se."sessionStartDatetime" AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Muscat') , 'Mon DD') AS day_label,
                SUM(
                    CASE
                        WHEN se.download ~ '^[0-9]+$'
                        THEN se.download::numeric
                        ELSE 0
                    END
                ) / (1024 * 1024 * 1024) AS download_gb,
                SUM(
                    CASE
                        WHEN se.upload ~ '^[0-9]+$'
                        THEN se.upload::numeric
                        ELSE 0
                    END
                ) / (1024 * 1024 * 1024) AS upload_gb
            FROM
                public."Session" AS se
            WHERE
                se."sessionStartDatetime" BETWEEN
                ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
                AND
                ('${to}'   AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
                AND se.vlan IN (${vlanId})
            GROUP BY
                TO_CHAR(((se."sessionStartDatetime" AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Muscat'), 'Mon DD')
            ORDER BY
                MIN(((se."sessionStartDatetime" AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Muscat'));
            `;

  return await runQuery(query);
}
// Session By Day Chart
export async function getDailySessionsByVlanAndDateRange(vlanId, from, to) {
  const query = `
    SELECT
        DATE(((se."sessionStartDatetime" AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Muscat')) AS day_label,
        COUNT(se."sessionId") AS sessions,
        SUM(
            CASE
                WHEN se.download ~ '^[0-9]+$'
                THEN se.download::numeric
                ELSE 0
            END
        ) / (1024 * 1024 * 1024) AS download_gb,
        SUM(
            CASE
                WHEN se.upload ~ '^[0-9]+$'
                THEN se.upload::numeric
                ELSE 0
            END
        ) / (1024 * 1024 * 1024) AS upload_gb
    FROM
        public."Session" AS se
    WHERE
        se."sessionStartDatetime" BETWEEN
        ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
        AND
        ('${to}'   AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
        AND se.vlan IN (${vlanId})
    GROUP BY
        DATE(((se."sessionStartDatetime" AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Muscat'))
    ORDER BY
        DATE(((se."sessionStartDatetime" AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Muscat')) ASC;
    `;

  return await runQuery(query);
}

// Peak Hours Chart
export async function getPeakHoursByVlanAndDateRange(vlanId, from, to) {
  const query = `
    SELECT
        EXTRACT(HOUR FROM (((se."sessionStartDatetime" AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Muscat'))) AS hour_of_day,
        TO_CHAR(((se."sessionStartDatetime" AT TIME ZONE 'UTC') AT TIME ZONE 'Asia/Muscat'), 'HH12 AM') AS HOD,
        COUNT(*) AS sessions,
        SUM(COALESCE(CAST(NULLIF(se."download", '') AS BIGINT), 0)) / (1024 * 1024 * 1024) AS download_gb,
        SUM(COALESCE(CAST(NULLIF(se."upload", '') AS BIGINT), 0)) / (1024 * 1024 * 1024) AS upload_gb
    FROM
        public."Session" AS se
    WHERE
        se.vlan IN (${vlanId})
        AND
        se."sessionStartDatetime" BETWEEN
        ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
        AND
        ('${to}'   AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
    GROUP BY
        hour_of_day, HOD
    ORDER BY
        hour_of_day ASC;
    `;

  return await runQuery(query);
}

// New vs Return Chart
export async function getNewReturnByVlanAndDateRange(vlanId, from, to) {
  const query = `
    WITH user_sessions AS (
        SELECT
            SPLIT_PART("localId", '_', 1) AS phone_number,
            COUNT(*) AS session_count
        FROM
            public."Session"
        WHERE
            vlan IN (${vlanId})
            AND
            "sessionStartDatetime" BETWEEN
            ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
            AND
            ('${to}'   AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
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
    public."Session" AS se
    WHERE
        se.vlan IN (${vlanId})
        AND se."sessionStartDatetime" BETWEEN
        ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
        AND
        ('${to}'   AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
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
    public."Session" AS se
    WHERE
        se.vlan IN (${vlanId})
            AND
            se."sessionStartDatetime" BETWEEN
            ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
            AND
            ('${to}'   AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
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
        FROM public."Session"
        WHERE vlan IN (${vlanId})
        AND
        "sessionStartDatetime" BETWEEN
        ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
        AND
        ('${to}'   AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
    ),
    ranked_all AS (
        SELECT
            device,
            COUNT(*) AS session_count
        FROM public."Session"
        WHERE vlan IN (${vlanId})
            AND
            "sessionStartDatetime" BETWEEN
            ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
            AND
            ('${to}'   AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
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
      count(se."sessionId") as LoggedInUsers,
      SUM(CASE
              WHEN se.download ~ '^[0-9]+$'
              THEN se.download::numeric
              ELSE 0
          END) / (1024 * 1024 * 1024) AS download,
      SUM(CASE
          WHEN se.upload ~ '^[0-9]+$'
          THEN se.upload::numeric
          ELSE 0
      END) / (1024 * 1024 * 1024) AS upload
    FROM
        public."Session" AS se
    LEFT JOIN
        public."Vlan" AS v ON se.vlan = v.vlan
        WHERE se.vlan IN (${vlanId})
        AND
        se."sessionStartDatetime" BETWEEN
        ('${from}' AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
        AND
        ('${to}'   AT TIME ZONE 'Asia/Muscat' AT TIME ZONE 'UTC')
    GROUP BY
        se.vlan, v."vlanName"
    ORDER BY
        se.vlan;
    `;
  return await runQuery(query);
}

async function runQuery(query) {
  const client = await SessionPool.connect();
  const result = await client.query(query);
  const data = result.rows;
  client.release();
  return data;
}
