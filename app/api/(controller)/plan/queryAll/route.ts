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
        const { page, pageSize, keyword, noUserPlan, noPagination, onlyUserPlans } = requestBody;

        let pagination = {};
        if (!noPagination) {
            const skip = page * pageSize;
            const take = pageSize;
            pagination = {
                skip: skip,
                take: take
            };
        }

        let userIdWhere: any = {};
        if (onlyUserPlans) {
            const session = await auth();
            if (session.user.role == "user") {
                userIdWhere = {
                    userId: { equals: session.user.id }
                }    
            }
        } else if (noUserPlan) {
            userIdWhere = {
                userId: { equals: null }
            }
        }
        
        const list = await db.plan.findMany({
            where: {
                OR: [
                    { planId: { contains: keyword  } },
                    { planName: { contains: keyword } }
                ],
                ...userIdWhere
            },
            ...pagination,
            include: {
                User: true
            }
        });

        const sanitizedList = excludeFieldsFromArray(list, ["password"]);

        const total = await db.plan.count({
            where: {
                OR: [
                    { planId: { contains: keyword  } },
                    { planName: { contains: keyword } }
                ],
                ...userIdWhere
            }
        });
        
        response.setData({
            list: sanitizedList,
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