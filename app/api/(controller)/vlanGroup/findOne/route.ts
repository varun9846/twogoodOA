// @ts-nocheck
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
import findOneVlanGroup from "./findOneService";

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
