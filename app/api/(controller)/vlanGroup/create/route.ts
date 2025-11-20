import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import {
  VlanCreateSchema,
  VlanGroupCreateSchema
} from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import { StopError } from "@/app/core/utils/utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  // logIncomingRequests(request);
  const response = new ResponseDTO();
  try {
    await connectMysql();

    const requestBody = VlanGroupCreateSchema.parse(await request.json());
    const { name, clientDetails, description, vlans } = requestBody;

    const isExists = await db.vlanGroup.findUnique({ where: { name } });
    if (isExists) {
      throw new StopError("VlanGroup " + name + " Already Exists.");
    }

    if (vlans && vlans.length > 0) {
      // Check if any of the vlans are already associated with a vlan
      const existingVlanAssociations = await db.vlan.findMany({
        where: {
          id: {
            in: vlans
          },
          vlanGroupId: {
            not: null
          }
        }
      });

      if (existingVlanAssociations.length > 0) {
        throw new StopError(
          "One or more Vlans are already associated with another vlan"
        );
      }
    }

    let vlansConnect = {};

    if (vlans && vlans.length > 0) {
      vlansConnect = {
        vlans: {
          connect: vlans.map((id) => ({ id }))
        }
      };
    }

    const dbVlanGroup = await db.vlanGroup.create({
      data: {
        name,
        clientDetails,
        description,
        ...vlansConnect
      }
    });

    response.setData(dbVlanGroup);
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }
  return NextResponse.json(response, { status: response.statusCode });
}
