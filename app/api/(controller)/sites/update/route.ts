import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SiteSchema, VlanCreateSchema } from "@/app/core/models/schemas";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { HttpStatusCode } from "axios";
import { StopError } from "@/app/core/utils/utils";
import { AuthHelper } from "@/app/core/services/auth-helper";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    const user = AuthHelper.ensureAdmin();
    await connectMysql();

    const requestBody = SiteSchema.parse(await request.json());
    const {
      id,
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

    const existing = await db.sites.findUnique({ where: { id } });
    if (!existing) {
      throw new StopError(`Site with ID ${id} not found.`);
    }

    // Check for duplicate name, url, or isDefault=true (excluding current site)
    const duplicate = await db.sites.findFirst({
      where: {
        id: { not: id },
        OR: [
          { name },
          { url },
          { siteToken },
          { isDefault: true }
        ]
      }
    });

    if (duplicate) {
      if (duplicate.name === name) {
        throw new StopError(`Another site with the name "${name}" already exists.`);
      } else if (duplicate.url === url) {
        throw new StopError(`Another site with the URL "${url}" already exists.`);
      } else if (duplicate.siteToken === siteToken) {
        throw new StopError(`Another site with the Site Token "${siteToken}" already exists.`);
      } else if (duplicate.isDefault && isDefault) {
        throw new StopError(`A default site already exists. Only one site can be marked as default.`);
      }
    }

    const updatedSite = await db.sites.update({
      where: { id },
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

    response.setData(updatedSite);
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
