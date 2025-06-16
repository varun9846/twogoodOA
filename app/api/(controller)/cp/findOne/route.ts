import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema } from "@/app/core/models/schemas";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import { StopError } from "@/app/core/utils/utils";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {

        await connectMysql();

        const requestBody = SearchSchema.parse(await request.json());
        const { id } = requestBody;

        if (!id) {
            throw new StopError("Captive Portal ID is required!");
        }

        const captivePortal = await db.captivePortal.findMany({
            where: {
                id: id
            },
            include: {
                media: {
                    include: {
                        media: {
                            include: {
                                image: true
                            }
                        }
                    }
                },
                vlans: true
            }
        });

        response.setData({
            list: captivePortal
        });

    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }
    return NextResponse.json(response, { status: response.statusCode });    
}