import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import {
  SiteSchema,
} from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { StopError } from "@/app/core/utils/utils";
import { AuthHelper } from "@/app/core/services/auth-helper";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  // logIncomingRequests(request);
  const response = new ResponseDTO();
  try {

    const user = AuthHelper.ensureAdmin();

    await connectMysql();

    const requestBody = SiteSchema.parse(await request.json());
    const {
      customer,
      description,
      isActive,
      isCore,
      isDefault,
      name,
      password,
      siteToken,
      url,
      GPSCoordinates
    } = requestBody;

    const existingSite = await db.sites.findFirst({
      where: {
        OR: [
          { name },
          { url },
          { siteToken },
          { isDefault: true }
        ]
      }
    });

    if (existingSite) {
      if (existingSite.name === name) {
        throw new StopError(`Site with name "${name}" already exists.`);
      } else if (existingSite.url === url) {
        throw new StopError(`Site with URL "${url}" already exists.`);
      } else if (existingSite.siteToken === siteToken) {
        throw new StopError(`Site with Site Token "${siteToken}" already exists.`);
      } else if (existingSite.isDefault && isDefault) {
        throw new StopError(`A default site already exists. Only one site can be marked as default.`);
      }
    }

    const dbSite = await db.sites.create({
      data: {
        customer,
        description,
        isActive,
        isCore,
        isDefault,
        name,
        password,
        siteToken,
        url,
        GPSCoordinates
      }
    });

    response.setData(dbSite);
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }
  return NextResponse.json(response, { status: response.statusCode });
}
