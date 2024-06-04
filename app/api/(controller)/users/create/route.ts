import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { UserCreateSchema, UserCreateType } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import bcrypt from "bcrypt";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";


export async function POST( request: NextRequest, nextResponse: NextResponse) {
    // logIncomingRequests(request);
    const response = new ResponseDTO();
    try {
        await connectMysql();

        const requestBody = UserCreateSchema.parse(await request.json());
        const { 
            name, email, password, role,
            organization, vlans
        } = requestBody;

        const hashedPassword = await bcrypt.hash(password, 10);

        const isExists = await db.user.findUnique({ where: { email } });
        if (isExists) {
            throw Error("User Exists");
        }

        // Check if any of the VLANs are already associated with a user
        const existingVlanAssociations = await db.vlan.findMany({
            where: {
                id: {
                    in: vlans
                },
                userId: {
                    not: null
                }
            }
        });

        if (existingVlanAssociations.length > 0) {
            throw new Error("One or more VLANs are already associated with another user");
        }

        const dbUser = await db.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role,
                vlans: {
                    connect: vlans.map(id => ({ id }))
                },
                organization: organization || ''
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