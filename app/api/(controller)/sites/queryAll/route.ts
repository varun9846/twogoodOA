import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema, UserCreateSchema, UserCreateType } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import { AuthHelper } from "@/app/core/services/auth-helper";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {

        const user = AuthHelper.ensureAdmin();

        await connectMysql();

        const requestBody = SearchSchema.parse(await request.json());
        const { page, pageSize, keyword, noPagination } = requestBody;

        let pagination = {};
        if (!noPagination) {
            const skip = page * pageSize;
            const take = pageSize;
            pagination = {
                skip: skip,
                take: take
            };
        }
        
        const list = await db.sites.findMany({
            where: {
                OR: [
                    { name: { contains: keyword  } },
                    { customer: { contains: keyword } },
                    { description: { contains: keyword } },
                    { url: { contains: keyword } },
                    { GPSCoordinates: {contains: keyword} }
                ]
            },
            ...pagination,
            orderBy: {
                createdAt: "desc"
            }
        });

        const total = await db.sites.count({
            where: {
                OR: [
                    { name: { contains: keyword  } },
                    { customer: { contains: keyword } },
                    { description: { contains: keyword } },
                    { url: { contains: keyword } },
                    { GPSCoordinates: {contains: keyword} }
                ]
            },
        });
        
        response.setData({
            list,
            total,
            ...pagination,
            noPagination
        });

    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }
    return NextResponse.json(response, { status: response.statusCode });    
}