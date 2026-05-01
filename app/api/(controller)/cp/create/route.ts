import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { CPCreateSchema } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import { defaultCPConfig } from "@/app/core/lib/defaultCPConfig";


export async function POST( request: NextRequest, nextResponse: NextResponse) {
    // logIncomingRequests(request);
    const response = new ResponseDTO();
    try {
        await connectMysql();

        const requestBody = CPCreateSchema.parse(await request.json());
        const { 
            name,
            customer,
            description,
            template
        } = requestBody;

        const defaultPortal = await db.captivePortal.findFirst({
            where: {isDefault: true}
        })

        let config = {};
        if (defaultPortal && defaultPortal.config) {
            config = defaultPortal.config;
        }else{
            config = defaultCPConfig;
        }

        const savedCP = await db.captivePortal.create({
            data: {

                name,
                customer,
                description,
                template: template,
                config,

                isDefault: false,
                isActive: false

            }
        });

        response.setData(savedCP);
    } catch (error) {
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }
    return NextResponse.json(response, { status: response.statusCode });    
    
}