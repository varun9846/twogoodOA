import { NextRequest, NextResponse } from "next/server";
import SessionPool from "./db/db";

export async function getTodaySessionCount(vlanId) {
    
    const query = `
        SELECT COUNT(*) as total_sessions
        FROM "Session" 
        WHERE vlan = '${vlanId}' 
    `;
    
    return await runSessionQuery(query);
}

async function runSessionQuery(query) {
  const client = await SessionPool.connect();
  console.log("Query Running");
  const result = await client.query(query);
  console.log("Query Run Complete");
  const data = result.rows;
  client.release();
  return data;
}
