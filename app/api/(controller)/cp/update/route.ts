import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { VlanCreateSchema } from "@/app/core/models/schemas";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { HttpStatusCode } from "axios";
import { StopError } from "@/app/core/utils/utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {
        await connectMysql();

        const requestBody = VlanCreateSchema.parse(await request.json());
        const { 
            id,
            vlan,
            vlanName,
            ownerName,
            locationType,
            description,
            GPSCoordinates,
            city
        } = requestBody;

        const existingVlan = await db.vlan.findUnique({ where: { id } });
        if (!existingVlan) {
            throw new StopError(`VLAN with ID ${id} not found.`);
        }

        // Check if another VLAN with the same vlan value exists
        const duplicateVlan = await db.vlan.findFirst({
            where: {
                vlan,
                NOT: { id }
            }
        });
        if (duplicateVlan) {
            throw new StopError(`VLAN ${vlan} is already in use by another record.`);
        }

        const updatedVlan = await db.vlan.update({
            where: { id },
            data: {
                vlan,
                vlanName,
                ownerName,
                locationType,
                description,
                GPSCoordinates,
                city
            }
        });

        response.setData(updatedVlan);
    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }

    return NextResponse.json(response, { status: response.statusCode });
}
