// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { ExportSearchSchema } from "@/app/core/models/schemas";
import ResponseDTO from "@/app/api/_dto/api/response";
import { connectMysql, db } from "@/app/db/prisma/mysql";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    await connectMysql();

    const requestBody = ExportSearchSchema.parse(await request.json());
    const {
      userId,
      page = 0,
      pageSize = 10
    } = requestBody;

    const whereClause = { userId: String(userId) };

    // Get total count
    const total = await db.exportJobs.count({
      where: whereClause
    });

    // Get paginated records
    const tasks = await db.exportJobs.findMany({
      where: whereClause,
      orderBy: { createdAt: "desc" },
      skip: page * pageSize,
      take: pageSize
    });

    response.setData({ list: tasks, total });

  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
