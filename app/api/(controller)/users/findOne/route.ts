import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema, UserCreateSchema, UserCreateType } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import bcrypt from "bcrypt";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import { excludeFields, excludeFieldsFromArray } from "@/app/core/utils/utils";


export async function POST( request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {

        await connectMysql();

        const requestBody = SearchSchema.parse(await request.json());
        const { id } = requestBody;

        const list = await db.user.findUnique({
            where: {
                id: id
            },
            include: {
                vlans: true,
                  vlanGroups: {
                       include: { vlanGroup: true },
            },
            }
        });

        const sanitizedList = excludeFields(list, ["password"])

        response.setData({
            list: sanitizedList
        });

    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }
    return NextResponse.json(response, { status: response.statusCode });    
}