import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { z } from "zod";

// Schema for uploaded JSON array
const VlanUploadSchema = z.array(
  z.object({
    vlan: z.string(), // required
    vlanName: z.string().optional(),
    ownerName: z.string().optional(),
    GPSCoordinates: z.string().optional(),
    city: z.string().optional(),
    locationType: z.string().optional(),
    description: z.string().optional(),
    userId: z.string().optional(),
    cpid: z.string().optional(),
    siteId: z.string().optional(),
    vlanGroupId: z.string().optional()
  })
);

interface UploadResult {
  vlan: string;
  success: boolean;
  remarks: string;
}

export async function POST(request: NextRequest) {
  const response = new ResponseDTO();

  try {
    // --- 1. Validate Access Code ---
    const accessCode = request.nextUrl.searchParams.get("access_code");
    if (
      !accessCode ||
      accessCode !== process.env.API_KIOSK_REQUEST_AUTH_STRING
    ) {
      response.setMessage("Auth String Not Found!");
      response.setStatusCode(403);
      return NextResponse.json(response, { status: 403 });
    }

    // --- 2. Parse Form Data & File ---
    const form = await request.formData();
    const file = form.get("file") as File | null;

    if (!file) {
      response.setMessage("File not found in request");
      response.setStatusCode(400);
      return NextResponse.json(response, { status: 400 });
    }

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const json = JSON.parse(fileBuffer.toString("utf8"));
    const parsedData = VlanUploadSchema.parse(json);

    // --- 3. Connect DB ---
    await connectMysql();

    // --- 4. Process each VLAN ---
    const results: UploadResult[] = [];

    for (const item of parsedData) {
      let remarks: string[] = [];

      // Validate relations
      let userExists = true,
        cpExists = true,
        siteExists = true,
        vlanGroupExists = true;

      if (item.userId) {
        const user = await db.user.findUnique({ where: { id: item.userId } });
        if (!user) {
          userExists = false;
          remarks.push(`User with ID ${item.userId} not found`);
        }
      }

      if (item.cpid) {
        const cp = await db.captivePortal.findUnique({
          where: { id: item.cpid }
        });
        if (!cp) {
          cpExists = false;
          remarks.push(`CaptivePortal with ID ${item.cpid} not found`);
        }
      }

      if (item.siteId) {
        const site = await db.sites.findUnique({ where: { id: item.siteId } });
        if (!site) {
          siteExists = false;
          remarks.push(`Site with ID ${item.siteId} not found`);
        }
      }

      if (item.vlanGroupId) {
        const group = await db.vlanGroup.findUnique({
          where: { id: item.vlanGroupId }
        });
        if (!group) {
          vlanGroupExists = false;
          remarks.push(`VlanGroup with ID ${item.vlanGroupId} not found`);
        }
      }

      try {
        const upserted = await db.vlan.upsert({
          where: { vlan: item.vlan },
          update: {
            vlanName: item.vlanName ?? undefined,
            ownerName: item.ownerName ?? undefined,
            GPSCoordinates: item.GPSCoordinates ?? undefined,
            city: item.city ?? undefined,
            locationType: item.locationType ?? undefined,
            description: item.description ?? undefined,
            userId: userExists ? item.userId : null,
            cpid: cpExists ? item.cpid : null,
            siteId: siteExists ? item.siteId : null,
            vlanGroupId: vlanGroupExists ? item.vlanGroupId : null
          },
          create: {
            vlan: item.vlan,
            vlanName: item.vlanName ?? "",
            ownerName: item.ownerName ?? "",
            GPSCoordinates: item.GPSCoordinates ?? "",
            city: item.city ?? "",
            locationType: item.locationType ?? "",
            description: item.description ?? "",
            userId: userExists ? item.userId : null,
            cpid: cpExists ? item.cpid : null,
            siteId: siteExists ? item.siteId : null,
            vlanGroupId: vlanGroupExists ? item.vlanGroupId : null
          }
        });

        results.push({
          vlan: upserted.vlan,
          success: true,
          remarks: remarks.join("; ") || "Upserted successfully"
        });
      } catch (err) {
        results.push({
          vlan: item.vlan,
          success: false,
          remarks: `Error: ${(err as Error).message}`
        });
      }
    }

    response.setMessage("VLAN upload completed");
    response.setData(results);
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
