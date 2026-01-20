import { includes } from "lodash";
import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import {
  SearchSchema,
  UserCreateSchema,
  UserCreateType
} from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import bcrypt from "bcrypt";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import {
  excludeFields,
  excludeFieldsFromArray,
  StopError
} from "@/app/core/utils/utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    await connectMysql();

    const requestBody = SearchSchema.parse(await request.json());
    const { id } = requestBody;

    const list = await findOneVlanGroup(id, {
      includeVlans: true,
      includePlans: true
    });

    response.setData({
      list: list
    });
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }
  return NextResponse.json(response, { status: response.statusCode });
}

type FindOneVlanGroupOptions = {
  includeVlans?: boolean;
  includePlans?: boolean;
};

export async function findOneVlanGroup(
  id: string,
  options: FindOneVlanGroupOptions = {}
) {
  const { includeVlans = false, includePlans = false } = options;

  const result = db.vlanGroup.findUnique({
    where: {
      id
    },
    include: includeVlans
      ? {
          vlans: includePlans
            ? {
                include: {
                  plans: true
                }
              }
            : true
        }
      : undefined
  });

  if (!result || !result[0]) new StopError(`No vlanGroup found with ID ${id}`);

  return result;
}
