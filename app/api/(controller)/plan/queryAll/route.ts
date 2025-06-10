import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema, UserCreateSchema, UserCreateType } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import { excludeFieldsFromArray } from "@/app/core/utils/utils";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {

        await connectMysql();

        const requestBody = SearchSchema.parse(await request.json());
        const { page, pageSize, keyword, noVlanPlan, noPagination, onlyVlanPlans, vlanId, siteId } = requestBody;

        let pagination = {};
        if (!noPagination) {
            const skip = page * pageSize;
            const take = pageSize;
            pagination = {
                skip: skip,
                take: take
            };
        }

        let vlanIdWhere: any = {};
        if (onlyVlanPlans) {
            vlanIdWhere = {
                vlanId: { equals: vlanId }
            }
        } else if (noVlanPlan) {
            vlanIdWhere = {
                vlanId: { equals: null }
            }
        }
        
        let siteIdWhere: any = {};
        if (siteId) {
            siteIdWhere = {
                siteId: { equals: siteId }
            }
        }
        
        const list = await db.plan.findMany({
            where: {
                OR: [
                    { planId: { contains: keyword  } },
                    { planName: { contains: keyword } }
                ],
                ...vlanIdWhere,
                ...siteIdWhere
            },
            ...pagination
        });

        const sanitizedList = excludeFieldsFromArray(list, ["password"]);

        const total = await db.plan.count({
            where: {
                OR: [
                    { planId: { contains: keyword  } },
                    { planName: { contains: keyword } }
                ],
                ...vlanIdWhere,
                ...siteIdWhere
            }
        });
        
        response.setData({
            list: sanitizedList,
            total,
            ...pagination,
            noPagination,
            noVlanPlan,
            onlyVlanPlans,
            siteId
        });

    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }
    return NextResponse.json(response, { status: response.statusCode });    
}