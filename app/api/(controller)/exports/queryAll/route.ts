// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { ExportSearchSchema } from "@/app/core/models/schemas";
import ResponseDTO from "@/app/api/_dto/api/response";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { excludeFields } from "@/app/core/utils/utils";
import { auth } from "@/auth";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    await connectMysql();

    const requestBody = ExportSearchSchema.parse(await request.json());
    const {
      userId,
      page,
      pageSize
    } = requestBody;

    // ⬇️ Get user session (using next-auth or your logic)
    const session = await auth(); // or however you're fetching session
    if (!session || !session.user) {
      response.message = "Unauthorized";
      return NextResponse.json(response, { status: 401 });
    }

    const user = session.user;

    // ⬇️ If not admin and no userId passed, throw error
    if (user.role !== "admin" && !userId) {
      response.message = "User ID is required for non-admin users.";
      return NextResponse.json(response, { status: 400 });
    }

    const whereClause = (userId && { userId: String(userId) }) || {};

    // Get total count
    const total = await db.exportJobs.count({
      where: whereClause
    });

    const skip = page * pageSize;
    const take = pageSize;
    const list = await db.exportJobs.findMany({
        where: whereClause,
        orderBy: { createdAt: "desc" },
        skip: skip,
        take: take,
        include: {
          User: true
        }
    });

    const sanitizedList = excludeFields(list, ["password"])

    response.setData({ list: sanitizedList, total });

  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
