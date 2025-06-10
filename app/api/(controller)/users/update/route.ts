import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { UserCreateSchema, UserCreateType, UserUpdateSchema } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
var bcrypt = require('bcryptjs');
import {connectMysql, db} from "@/app/db/prisma/mysql";
// import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import { StopError } from "@/app/core/utils/utils";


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
      site
    } = requestBody;
    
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

    const updatedUser = await db.user.update({
      where: { id },
      data: updatedData,
    });

    response.setData(updatedUser);
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
