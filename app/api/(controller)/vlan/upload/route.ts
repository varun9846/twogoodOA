import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { parse } from "csv-parse/sync";
import { Buffer } from "buffer";

interface VlanCSVRow {
  vlan: string;
  vlanName?: string;
  ownerName?: string;
  GPSCoordinates?: string;
  city?: string;
  locationType?: string;
  description?: string;
  userId?: string;
  cpid?: string;
  siteId?: string;
  vlanGroupId?: string;
  plans?: string; // comma-separated plan IDs
}

interface UploadResult {
  vlan: string;
  success: boolean;
  remarks: string;
}

export async function POST(request: NextRequest) {
  const response = new ResponseDTO<UploadResult[]>();

  try {
    // --- 1. Auth ---
    const accessCode = request.nextUrl.searchParams.get("access_code");
    if (
      !accessCode ||
      accessCode !== process.env.API_KIOSK_REQUEST_AUTH_STRING
    ) {
      response.setMessage("Auth String Not Found!");
      response.setStatusCode(403);
      return NextResponse.json(response, { status: 403 });
    }

    // --- 2. Parse CSV ---
    const form = await request.formData();
    const file = form.get("file") as File | null;
    if (!file) {
      response.setMessage("File not found in request");
      response.setStatusCode(400);
      return NextResponse.json(response, { status: 400 });
    }

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const csvText = fileBuffer.toString("utf8");

    const rows: VlanCSVRow[] = parse(csvText, {
      columns: true,
      skip_empty_lines: true,
      trim: true
    });

    if (rows.length === 0) {
      response.setMessage("CSV file is empty");
      response.setStatusCode(400);
      return NextResponse.json(response, { status: 400 });
    }

    // --- 3. Connect DB ---
    await connectMysql();

    // --- 4. Begin Transaction for atomic bulk insert/update ---
    const results: UploadResult[] = [];

    await db.$transaction(async (tx) => {
      for (const item of rows) {
        const remarks: string[] = [];

        // Validate relations
        // if (item.userId) {
        //   const userExists = await tx.user.findUnique({
        //     where: { id: item.userId }
        //   });
        //   if (!userExists) remarks.push(`User ID ${item.userId} not found`);
        // }

        // if (item.cpid) {
        //   const cpExists = await tx.captivePortal.findUnique({
        //     where: { id: item.cpid }
        //   });
        //   if (!cpExists)
        //     remarks.push(`CaptivePortal ID ${item.cpid} not found`);
        // }

        if (item.siteId) {
          const siteExists = await tx.sites.findUnique({
            where: { id: item.siteId }
          });
          if (!siteExists) remarks.push(`Site ID ${item.siteId} not found`);
        }

        if (item.vlanGroupId) {
          const groupExists = await tx.vlanGroup.findUnique({
            where: { id: item.vlanGroupId }
          });
          if (!groupExists)
            remarks.push(`VlanGroup ID ${item.vlanGroupId} not found`);
        }

        if (remarks.length > 0) {
          throw new Error(
            `Row VLAN=${item.vlan} failed: ${remarks.join("; ")}`
          );
        }

        // Upsert VLAN
        const upsertedVlan = await tx.vlan.upsert({
          where: { vlan: item.vlan },
          update: {
            vlanName: item.vlanName ?? undefined,
            ownerName: item.ownerName ?? undefined,
            GPSCoordinates: item.GPSCoordinates ?? undefined,
            city: item.city ?? undefined,
            locationType: item.locationType ?? undefined,
            description: item.description ?? undefined,
            // userId: item.userId ?? null,
            // cpid: item.cpid ?? null,
            siteId: item.siteId ?? null,
            vlanGroupId: item.vlanGroupId ?? null
          },
          create: {
            vlan: item.vlan,
            vlanName: item.vlanName ?? "",
            ownerName: item.ownerName ?? "",
            GPSCoordinates: item.GPSCoordinates ?? "",
            city: item.city ?? "",
            locationType: item.locationType ?? "",
            description: item.description ?? "",
            // userId: item.userId ?? null,
            // cpid: item.cpid ?? null,
            siteId: item.siteId ?? null,
            vlanGroupId: item.vlanGroupId ?? null
          }
        });

        // --- Handle Plans (comma-separated plan IDs) ---
        // if (item.plans) {
        //   const planIds = item.plans
        //     .split(",")
        //     .map((p) => p.trim())
        //     .filter(Boolean);

        //   // Delete previous plans for this VLAN to sync
        //   await tx.plan.deleteMany({ where: { vlanId: upsertedVlan.id } });

        //   // Insert new plans
        //   for (const pid of planIds) {
        //     await tx.plan.create({
        //       data: {
        //         planId: pid,
        //         planName: pid, // Optional: you may include a planName column in CSV
        //         vlanId: upsertedVlan.id
        //       }
        //     });
        //   }
        // }

        results.push({
          vlan: upsertedVlan.vlan,
          success: true,
          remarks: "Upserted successfully"
        });
      }
    });

    response.setMessage("VLAN CSV bulk upload successful");
    response.setData(results);
  } catch (error) {
    response.setMessage("VLAN CSV bulk upload failed");
    response.setStatusCode(500);

    // Return error details
    response.setData([
      { vlan: "N/A", success: false, remarks: (error as Error).message }
    ]);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
