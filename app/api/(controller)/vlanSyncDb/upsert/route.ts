import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { getVlansFromCms } from "@/app/api/services/vlan/getVlansFromCms";
import { upsertVlansInSyncDb } from "@/app/api/dataHubServer/methods";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const response = new ResponseDTO();

  try {
    const batchSize = 50000; // tune: 10k–100k depending on DB strength
    let cursor: string | undefined = undefined;

    let totalSynced = 0;
    let batches = 0;

    while (true) {
      const batch = await getVlansFromCms(batchSize, cursor);
      if (!batch.length) break;

      const result = await upsertVlansInSyncDb(batch);
      if (!result.success) throw new Error(result.error);

      totalSynced += result.synced;
      batches += 1;
      cursor = batch[batch.length - 1].id;

      // Optional: stop after N batches if this endpoint must be short-lived
      // if (batches >= 5) break;
    }

    response.setData({ success: true, totalSynced, batches });
  } catch (error) {
    response.handleError(error, request);
  }

  return NextResponse.json(response, { status: response.statusCode });
}










// import { NextRequest, NextResponse } from "next/server";
// import ResponseDTO from "@/app/api/_dto/api/response";
// import { getVlansFromCms } from "@/app/api/services/vlan/getVlansFromCms";
// import { SearchSchema } from "@/app/core/models/schemas";
// import { upsertVlansInSyncDb } from "@/app/api/dataHubServer/methods";

// export async function POST(request: NextRequest, nextResponse: NextResponse) {
//   const response = new ResponseDTO();

//   try {
//     const requestBody = SearchSchema.parse(await request.json());

//     // Sync should upsert ALL VLANs from CMS into sessions DB so that:
//     // - new VLANs get inserted
//     // - existing VLANs get updated (e.g. vlanName/description changes in Vlan Management)
//     const vlansToSync = await getVlansFromCms();
//     const Result = await upsertVlansInSyncDb(vlansToSync);
//     response.setData(vlansToSync);
//   } catch (error) {
//     console.error("Error in VLAN Upsert sync:", error);
//     response.handleError(error, request);
//   }

//   return NextResponse.json(response, { status: response.statusCode });
// }


