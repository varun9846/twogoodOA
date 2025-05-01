// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { SearchSchema } from "@/app/core/models/schemas";
import ResponseDTO from "@/app/api/_dto/api/response";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { Select } from "@mui/material";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    await connectMysql();

    const requestBody = SearchSchema.parse(await request.json());
    const {
      page = 0,
      pageSize = 10,
      keyword = ""
    } = requestBody;

    const conditions = [
      { imageName: { contains: keyword, mode: "insensitive" } },
      { imageURL: { contains: keyword, mode: "insensitive" } },
      { dimension: { contains: keyword, mode: "insensitive" } }
    ];

    // Regex to match DD-MM-YYYY
    const dateRegex = /^(\d{2})-(\d{2})-(\d{4})$/;

    const match = keyword.match(dateRegex);
    if (match) {
      const [_, day, month, year] = match;
      const startDate = new Date(`${year}-${month}-${day}T00:00:00`);
      const endDate = new Date(`${year}-${month}-${day}T00:00:00`);
      endDate.setDate(endDate.getDate() + 1);

      conditions.push({
        uploadAt: {
          gte: startDate,
          lt: endDate,
        }
      });
    }

    const whereClause = keyword ? { OR: conditions } : {};

    // Get total count
    const total = await db.images.count({ where: whereClause });

    // Get paginated records
    const tasks = await db.images.findMany({
      orderBy: { uploadAt: "desc" },
      where: whereClause,
      skip: page * pageSize,
      take: pageSize,
      include: {
          User: {
            select: {
              name: true,
              email: true,
              organization: true,
              image: true
            }
          },
          userId: false
      }
    });

    response.setData({ list: tasks, total });

  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
