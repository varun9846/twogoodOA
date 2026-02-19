import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { upsertVlansToBackup, SyncAllCmsVlans } from "@/app/api/dataHubServer/methods";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    const requestBody = await request.json().catch(() => ({}));
    const { keyword } = requestBody;

    // Sync should upsert ALL VLANs from CMS into sessions DB so that:
    // - new VLANs get inserted
    // - existing VLANs get updated (e.g. vlanName/description changes in Vlan Management)
    const vlansToSync = await SyncAllCmsVlans({ keyword: keyword || "" });
    const syncResult = await upsertVlansToBackup(vlansToSync);
    response.setData(syncResult);
  } catch (error) {
    response.handleError(error, request);
  }

  return NextResponse.json(response, { status: response.statusCode });
}
