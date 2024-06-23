import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { InitilizeAPISchema } from "@/app/core/models/schemas";
import { StopError } from "@/app/core/utils/utils";
import prisma from "@/prisma/client";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    // logIncomingRequests(request);

    const response = new ResponseDTO();
    try {

        const requestBody = InitilizeAPISchema.parse(await request.json());
        const { pass } = requestBody;

        if (!pass || pass <= 0) {
            throw new StopError("404 No Route Found....");
        }

        // Check if the user table is empty
        const existingUsers = await prisma.user.findMany();
        if (existingUsers.length === 0) {
            // User table is empty, so initialize the database
            await prisma.user.create({
                data: {
                id: 'clx3626qe0000u0l4rb2thxk1',
                name: 'Salman',
                email: 'salman@gmail.com',
                authenticationType: 'credentials',
                password: '$2b$10$wrwbZbdQmoWrYABATfiJzeIWciCgzoajaKhMCNNT9ZYh5bw.7r8tm',
                role: 'admin',
                isActive: true,
                organization: 'simpra',
                },
            });
            console.log('User data inserted successfully');
            response.setData("User data inserted successfully");
        } else {
            console.log('Database already initialized');
            response.setData("Database already initialized");
        }


    } catch (error) {
        response.handleError(error, request);
    }
    return NextResponse.json(response, { status: response.statusCode });
}