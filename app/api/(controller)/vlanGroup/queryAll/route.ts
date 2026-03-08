import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import logIncomingRequests from "@/app/api/_dto/api/logIncomingRequests";
import { auth } from "@/auth";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    await connectMysql();

    const requestBody = SearchSchema.parse(await request.json());
    const { page, pageSize, keyword, noPagination, includeVlans, noUserVlanGroups, onlyUserVlanGroups } = requestBody;

    let pagination = {};
    if (!noPagination) {
      const skip = page * pageSize;
      const take = pageSize;
      pagination = {
        skip: skip,
        take: take
      };
    }
    let userIdWhere: any = {};
    if (onlyUserVlanGroups) {
      const session = await auth();
      if (session.user.role == "user") {
        userIdWhere = {
          users: {
            some: {
              userId: session.user.id
            }
          }
        }
      }
    } else if (noUserVlanGroups) {
      userIdWhere = {
        users: {
          none: {}
        }
      }
    }



    const list = await db.vlanGroup.findMany({
      where: {
        AND: [
          {
            OR: [
              { name: { contains: keyword, mode: "insensitive" } },
              { clientDetails: { contains: keyword, mode: "insensitive" } },
              { description: { contains: keyword, mode: "insensitive" } }
            ]
          },
          userIdWhere
        ]
      },
      ...pagination,
      include: {
        vlans: includeVlans
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    const total = await db.vlanGroup.count({
      where: {
        AND: [
          {
            OR: [
              { name: { contains: keyword, mode: "insensitive" } },
              { clientDetails: { contains: keyword, mode: "insensitive" } },
              { description: { contains: keyword, mode: "insensitive" } }
            ]
          },
          userIdWhere
        ]
      }
    });

    response.setData({
      list: list,
      total,
      ...pagination,
      noPagination
    });
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }
  return NextResponse.json(response, { status: response.statusCode });
}
