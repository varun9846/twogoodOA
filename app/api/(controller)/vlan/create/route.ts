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
      captivePortal,
    } = requestBody;

    const isExists = await db.vlan.findUnique({ where: { vlan } });
    if (isExists) {
      throw new StopError("Vlan " + vlan + " Already Exists.");
    }

    let connectCP = {};
    if (captivePortal && captivePortal.id) {
      connectCP = {
        cp: {
          connect: { id: captivePortal.id },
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
        ...connectCP,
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
