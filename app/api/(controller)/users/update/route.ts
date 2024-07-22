import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { UserCreateSchema, UserCreateType } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
var bcrypt = require('bcryptjs');
import {connectMysql, db} from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";


export async function POST( request: NextRequest, nextResponse: NextResponse) {
    // logIncomingRequests(request);
    const response = new ResponseDTO();
    try {
        await connectMysql();

        const requestBody = UserCreateSchema.parse(await request.json());
        const { 
            id, email, password, role,
            organization, vlans
        } = requestBody;

        if (!id && !email) {
            throw new Error("Either id or email must be provided for updating a user.");
        }

        let existingUser;
        if (id) {
            existingUser = await db.user.findUnique({ where: { id } });
        } else if (email) {
            existingUser = await db.user.findUnique({ where: { email } });
        }

        if (!existingUser) {
            throw new Error("User not found.");
        }

        // Update the existing user
        const hashedPassword = password ? await bcrypt.hash(password, 10) : existingUser.password;
        const updatedUser = await db.user.update({
            where: { id: existingUser.id },
            data: {
                name: requestBody.name || existingUser.name,
                email: requestBody.email || existingUser.email,
                password: hashedPassword,
                role: requestBody.role || existingUser.role,
                organization: requestBody.organization || existingUser.organization || ''
            }
        });

        response.setData(updatedUser);
    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }
    return NextResponse.json(response, { status: response.statusCode });    
}