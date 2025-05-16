import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema, UserCreateSchema, UserCreateType } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import bcrypt from "bcrypt";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import { excludeFieldsFromArray } from "@/app/core/utils/utils";
import { auth } from "@/auth";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {

        await connectMysql();

        const requestBody = SearchSchema.parse(await request.json());
        const { page, pageSize, keyword } = requestBody;

        const skip = page * pageSize;
        const take = pageSize;
        let pagination = {
            skip: skip,
            take: take
        };
        
        const list = await db.captivePortal.findMany({
            where: {
                OR: [
                    { name: { contains: keyword  } },
                    { customer: { contains: keyword  } },
                    { description: { contains: keyword  } }
                ]
            },
            ...pagination,
            orderBy: {
                createdAt: "desc"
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

        const total = await db.captivePortal.count({
            where: {
                OR: [
                    { name: { contains: keyword  } },
                    { customer: { contains: keyword  } },
                    { description: { contains: keyword  } }
                ]
            }
        });
        
        response.setData({
            list: list,
            total,
            ...pagination
        });

    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }
    return NextResponse.json(response, { status: response.statusCode });    
}