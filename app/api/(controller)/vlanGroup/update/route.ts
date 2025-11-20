import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import {
  VlanCreateSchema,
  VlanGroupCreateSchema
} from "@/app/core/models/schemas";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { HttpStatusCode } from "axios";
import { StopError } from "@/app/core/utils/utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    await connectMysql();

    const requestBody = VlanGroupCreateSchema.parse(await request.json());
    const { id, name, clientDetails, description, vlans } = requestBody;

    const existingVlanGroup = await db.vlanGroup.findUnique({ where: { id } });
    if (!existingVlanGroup) {
      throw new StopError(`VLAN Group with ID ${id} not found.`);
    }

    // Check if another VLAN with the same vlan value exists
    const duplicateVlanGroup = await db.vlanGroup.findFirst({
      where: {
        name,
        NOT: { id }
      }
    });
    if (duplicateVlanGroup) {
      throw new StopError(
        `VLAN Group ${name} is already in use by another record.`
      );
    }

    if (vlans && vlans.length > 0) {
      // Check if any of the Vlans are already associated with a another vlan group
      const existingVlanAssociations = await db.vlan.findMany({
        where: {
          id: {
            in: vlans
          },
          AND: [
            {
              vlanGroupId: {
                not: null
              }
            },
            {
              vlanGroupId: {
                not: id
              }
            }
          ]
        }
      });

      if (existingVlanAssociations.length > 0) {
        throw new StopError(
          "One or more Vlan are already associated with another vlan Group"
        );
      }
    }

    let vlansConnect = {};

    if (vlans && vlans.length > 0) {
      vlansConnect = {
        vlans: {
          set: vlans?.map((id) => ({ id })) || [] // `set` replaces existing links
        }
      };
    }

    const data = {
      name,
      clientDetails,
      description,
      ...vlansConnect
    };

    const updatedVlanGroup = await db.vlanGroup.update({
      where: { id },
      data: data
    });

    response.setData(updatedVlanGroup);
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
