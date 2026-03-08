import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { UserUpdateSchema } from "@/app/core/models/schemas";
var bcrypt = require('bcryptjs');
import {connectMysql, db} from "@/app/db/prisma/mysql";
import { StopError } from "@/app/core/utils/utils";
// import logger from "@/app/core/logging/winston";
// import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    await connectMysql();

    const requestBody = UserUpdateSchema.parse(await request.json()); // Schema with optional password
    const {
      id,
      name,
      email,
      password,
      role,
      organization,
      vlans,
      vlanGroups,
      site
    } = requestBody;
    
    if (!id) throw new StopError("User id is required.");

    const existingUser = await db.user.findUnique({ where: { id } });
    if (!existingUser) {
      throw new StopError("User not found.");
    }

    const emailConflict = await db.user.findFirst({
      where: {
        email,
        NOT: { id },
      },
    });
    if (emailConflict) {
      throw new StopError("Email is already used by another user.");
    }

    let updatedData: any = {
      name,
      email,
      role,
      organization: organization || '',
    };

    if (password && password.trim() !== '') {
      const salt = bcrypt.genSaltSync(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      updatedData.password = hashedPassword;
    }

    if (vlans && vlans.length > 0) {
      updatedData.vlans = {
        set: vlans.map((id: string) => ({ id })),
      };
    }

    if (site && site.id) {
      const isSiteExists = await db.sites.findUnique({ where: { id: site.id } });
      if (!isSiteExists) {
        throw new StopError(site.label + " Site does not exists. ");
      }

      updatedData.dedicatedSite = {
        connect: { id: site.id }
      };
    }

     // Transaction: update user + replace join table rows
    const updatedUser = await db.$transaction(async (tx) => {
      // 1) Update user base fields + vlans + site
      await tx.user.update({
        where: { id },
        data: updatedData,
      });

      // 2) Replace VLAN group assignments via explicit join table
      // If vlanGroups is provided (even empty), treat it as "replace"
      if (Array.isArray(vlanGroups)) {
        await tx.userVlanGroup.deleteMany({ where: { userId: id } });

        if (vlanGroups.length > 0) {
          await tx.userVlanGroup.createMany({
            data: vlanGroups.map((gid: string) => ({
              userId: id,
              vlanGroupId: gid,
            })),
            skipDuplicates: true,
          });
        }
      }

      // 3) Return updated user with relations (useful for UI)
      return tx.user.findUnique({
        where: { id },
        include: {
          vlans: true,
          dedicatedSite: true,
          vlanGroups: { include: { vlanGroup: true } },
        },
      });
    });

    response.setData(updatedUser);
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
