import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema } from "@/app/core/models/schemas";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { StopError } from "@/app/core/utils/utils";


export async function POST(request: NextRequest) {
    // logIncomingRequests(request);
    const response = new ResponseDTO();

    try {
        await connectMysql();

        const serviceSecret = request.headers.get('x-service-secret');

        if (!serviceSecret || serviceSecret !== process.env.SERVICE_SECRET) {
            response.handleError(new Error("Unauthorized: 401"), request);
            return NextResponse.json(response, { status: 401 });
        }

        const requestBody = SearchSchema.parse(await request.json());
        const { vlanId } = requestBody;

        if (!vlanId) {
            throw new StopError("Vlan ID is required!");
        }
        // Find VLAN and get assigned Captive Portal ID
        const vlan = await db.vlan.findFirst({
            where: { vlan: vlanId.toString() },
            select: { cpid: true }
        });

        if (!vlan?.cpid) {
            throw new StopError("No Captive Portal assigned to this VLAN!");
        }

        // Get full Captive Portal with config
        const cp = await db.captivePortal.findUnique({ where: { id: vlan.cpid } });

        if (!cp) {
            throw new StopError("Captive Portal not found");
        }

        response.setData({
            cpId: cp.id,
            template: cp.template,
            config: cp.config
        });

    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }

    return NextResponse.json(response, { status: response.statusCode });
}