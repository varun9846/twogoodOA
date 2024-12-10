import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { UserCreateSchema, UserCreateType } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import {connectMysql, db} from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import { HttpStatusCode } from "axios";
import { StopError } from "@/app/core/utils/utils";
var bcrypt = require('bcryptjs');

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    // logIncomingRequests(request);
    const response = new ResponseDTO();
    try {
        await connectMysql();

        const requestBody = UserCreateSchema.parse(await request.json());
        const { 
            name, email, password, role,
            organization, vlans, plans
        } = requestBody;

            // create password hash
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const isExists = await db.user.findUnique({ where: { email } });
        if (isExists) {
            throw new StopError("User Already Exists.");
        }

        // if (vlans && vlans.length > 0) {
        //     // Check if any of the VLANs are already associated with a user
        //     const existingVlanAssociations = await db.vlan.findMany({
        //         where: {
        //             id: {
        //                 in: vlans
        //             },
        //             userId: {
        //                 not: null
        //             }
        //         }
        //     });

        //     if (existingVlanAssociations.length > 0) {
        //         throw new Error("One or more VLANs are already associated with another user");
        //     }
        // }

        // if (plans && plans.length > 0) {
        //     // Check if any of the Plans are already associated with a user
        //     const existingPlanAssociations = await db.plan.findMany({
        //         where: {
        //             id: {
        //                 in: plans
        //             },
        //             userId: {
        //                 not: null
        //             }
        //         }
        //     });

        //     if (existingPlanAssociations.length > 0) {
        //         throw new Error("One or more Plans are already associated with another user");
        //     }
        // }

        let vlansConnect = {};

        if (vlans && vlans.length > 0) {
            vlansConnect = {
                vlans: {
                connect: vlans.map(id => ({ id }))
            }}
        }

        let plansConnect = {};

        if (plans && plans.length > 0) {
            plansConnect = {
                plans: {
                connect: plans.map(id => ({ id }))
            }}
        }

        const dbUser = await db.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role,
                organization: organization || '',
                ...vlansConnect,
                ...plansConnect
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