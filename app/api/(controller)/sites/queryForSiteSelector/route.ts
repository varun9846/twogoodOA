// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import {
  SearchSchema,
  UserCreateSchema,
  UserCreateType
} from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { AuthHelper } from "@/app/core/services/auth-helper";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    await connectMysql();
    const user = await AuthHelper.getUserOrThrow();

    let where = {};
    if (user.role !== "admin" && user.role !== "omantelNOC") {
      where = {
        usersSiteDedicatedTo: {
          some: {
            id: user.id
          }
        }
      };
    }

    const list = await db.sites.findMany({
      where,
      select: {
        id: true,
        name: true,
        isDefault: true
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    response.setData({
      list
    });
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }
  return NextResponse.json(response, { status: response.statusCode });
}
