import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { upsertVlansToBackup, getCmsVlansNotInBackup } from "@/app/api/dataHubServer/methods";
import type { Prisma } from "@prisma/client";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    const requestBody = await request.json().catch(() => ({}));
    const { keyword } = requestBody;

    
    const { list: vlansToSync } = await getCmsVlansNotInBackup({
      keyword: keyword || "",
      page: 0,
      pageSize: 10000 // Large page size to get all records
    });

    if (!vlansToSync || vlansToSync.length === 0) {
      response.setData({
        success: true,
        synced: 0,
        failed: 0,
        errors: [],
        message: "No VLANs found to sync. All VLANs are already synced."
      });
      return NextResponse.json(response, { status: response.statusCode });
    }

    const syncResult = await upsertVlansToBackup(vlansToSync);

    if (syncResult.success) {
      response.setData({
        success: true,
        synced: syncResult.synced,
        failed: syncResult.failed,
        errors: syncResult.errors,
        message: `Successfully synced ${syncResult.synced} VLAN(s) to backup database`
      });
    } else {
      response.setStatusCode(500);
      response.setData({
        success: false,
        synced: syncResult.synced,
        failed: syncResult.failed,
        errors: syncResult.errors,
        message: `Sync failed. ${syncResult.failed} VLAN(s) failed to sync.`
      });
    }
  } catch (error) {
    response.handleError(error, request);
  }

  return NextResponse.json(response, { status: response.statusCode });
}
