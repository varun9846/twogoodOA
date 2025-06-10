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
        const { page, pageSize, keyword, noUserVlan, noPagination, onlyUserVlans, includePlans, includeSites, includeCP, includeUser } = requestBody;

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
        if (onlyUserVlans) {
            const session = await auth();
            if (session.user.role == "user") {
                userIdWhere = {
                    userId: { equals: session.user.id }
                }    
            }
        } else if (noUserVlan) {
            userIdWhere = {
                userId: { equals: null }
            }
        }

        console.log("include", {
                User: includeUser,
                cp: includeCP,
                site: includeSites,
                plans: includePlans
            });
        
        const list = await db.vlan.findMany({
            where: {
                OR: [
                    { vlan: { contains: keyword  } },
                    { vlanName: { contains: keyword } },
                    { ownerName: { contains: keyword } },
                    { locationType: { contains: keyword } },
                    { description: { contains: keyword } },
                    { GPSCoordinates: { contains: keyword } },
                    { city: { contains: keyword } }
                ],
                ...userIdWhere
            },
            ...pagination,
            include: {
                User: includeUser,
                cp: includeCP,
                site: includeSites,
                plans: includePlans
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        const sanitizedList = excludeFieldsFromArray(list, ["password"]);

        const total = await db.vlan.count({
            where: {
                OR: [
                    { vlan: { contains: keyword  } },
                    { vlanName: { contains: keyword } },
                    { ownerName: { contains: keyword } },
                    { locationType: { contains: keyword } },
                    { description: { contains: keyword } },
                    { GPSCoordinates: { contains: keyword } },
                    { city: { contains: keyword } }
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