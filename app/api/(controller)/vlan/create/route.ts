import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import {
  UserCreateSchema,
  UserCreateType,
  VlanCreateSchema,
} from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import bcrypt from "bcrypt";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import { HttpStatusCode } from "axios";
import { StopError } from "@/app/core/utils/utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  // logIncomingRequests(request);
  const response = new ResponseDTO();
  try {
    await connectMysql();

    const requestBody = VlanCreateSchema.parse(await request.json());
    const {
      id,
      vlan,
      vlanName,
      ownerName,
      locationType,
      description,
      GPSCoordinates,
      city,
      cp,
      site,
      plans
    } = requestBody;

    const isExists = await db.vlan.findUnique({ where: { vlan } });
    if (isExists) {
      throw new StopError("Vlan " + vlan + " Already Exists.");
    }

    const isSiteExists = await db.sites.findUnique({ where: { id: site.id } });
    if (!isSiteExists) {
      throw new StopError(site.label + " Site does not exists. ");
    }

    // if (plans && plans.length > 0) {

    //     // Check if any of the Plans are already associated with a vlan
    //     const existingPlanAssociations = await db.plan.findMany({
    //         where: {
    //             id: {
    //                 in: plans
    //             },
    //             vlanId: {
    //                 not: null
    //             }
    //         }
    //     });

    //     if (existingPlanAssociations.length > 0) {
    //         throw new StopError("One or more Plans are already associated with another vlan");
    //     }

    // }

    let plansConnect = {};

    if (plans && plans.length > 0) {
        plansConnect = {
            plans: {
            connect: plans.map(id => ({ id }))
        }}
    }

    let connectCP = {};
    if (cp && cp.id) {
      connectCP = {
        cp: {
          connect: { id: cp.id },
        },
      };
    }

    const dbVlan = await db.vlan.create({
      data: {
        vlan,
        vlanName,
        ownerName,
        locationType,
        description,
        GPSCoordinates,
        city,
        site: {
          connect: { id: site.id },
        },
        ...connectCP,
        ...plansConnect
      },
    });

    response.setData(dbVlan);
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }
  return NextResponse.json(response, { status: response.statusCode });
}
