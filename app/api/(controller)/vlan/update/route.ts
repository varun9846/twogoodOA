import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { VlanCreateSchema } from "@/app/core/models/schemas";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { HttpStatusCode } from "axios";
import { StopError } from "@/app/core/utils/utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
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
      plans,
      site,
    } = requestBody;

    const existingVlan = await db.vlan.findUnique({ where: { id } });
    if (!existingVlan) {
      throw new StopError(`VLAN with ID ${id} not found.`);
    }

    // Check if another VLAN with the same vlan value exists
    const duplicateVlan = await db.vlan.findFirst({
      where: {
        vlan,
        NOT: { id },
      },
    });
    if (duplicateVlan) {
      throw new StopError(`VLAN ${vlan} is already in use by another record.`);
    }

    const isSiteExists = await db.sites.findUnique({ where: { id: site.id } });
    if (!isSiteExists) {
      throw new StopError(site.label + " Site does not exists. ");
    }

    // if (plans && plans.length > 0) {
    //   // Check if any of the Plans are already associated with a vlan
    //   const existingPlanAssociations = await db.plan.findMany({
    //     where: {
    //       id: {
    //         in: plans,
    //       },
    //       AND: [
    //         {
    //           vlanId: {
    //             not: null,
    //           },
    //         },
    //         {
    //           vlanId: {
    //             not: id,
    //           },
    //         },
    //       ],
    //     },
    //   });

    //   if (existingPlanAssociations.length > 0) {
    //     throw new StopError(
    //       "One or more Plans are already associated with another vlan"
    //     );
    //   }
    // }

    let plansConnect = {};

    if (plans && plans.length > 0) {
      plansConnect = {
        plans: {
          set: plans?.map((id) => ({ id })) || [], // `set` replaces existing links
        },
      };
    }

    let connectCP = {};
    if (cp && cp.id) {
      connectCP = {
        cp: {
          connect: { id: cp.id },
        },
      };
    }

    const data = {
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
      ...plansConnect,
    };

    console.log("Update Vlan", data);

    const updatedVlan = await db.vlan.update({
      where: { id },
      data: data,
    });

    response.setData(updatedVlan);
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
