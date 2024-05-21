import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { UserCreateSchema, UserCreateType } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import bcrypt from "bcrypt";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";


export async function POST( request: NextRequest, nextResponse: NextResponse) {
    logIncomingRequests(request);
    const response = new ResponseDTO();
    try {
        await connectMysql();

        const requestBody = UserCreateSchema.parse(await request.json());
        const { name, email, password, role, authenticationType } = requestBody;

        const hashedPassword = await bcrypt.hash(password, 10);

        const isExists = await db.user.findUnique({ where: { email } });
        if (isExists) {
            throw Error("User Exists");
        }

        const dbUser = await db.user.create({
            data: {
                name,
                email,
                password: hashedPassword
            }
        });

        response.setData(dbUser);
    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }
    return NextResponse.json(response, { status: response.statusCode });    
    
}