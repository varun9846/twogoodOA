import { NextRequest, NextResponse } from "next/server";
import schema from "./schema";
import prisma from "@/prisma/client";
import connectToDB from "@/app/db/prisma/mysql/connect";
import bcrypt from "bcrypt";

export async function GET(request: NextRequest) {
  // Pagination is configured in the front react Query and at the backend with in Prisma as well.
  let startPage = parseInt(request.nextUrl.searchParams.get("_start") || "1");
  let pageLimit = parseInt(request.nextUrl.searchParams.get("_limit") || "20");
  console.log(startPage, pageLimit);

  const users = await prisma.user.findMany({
    // skip: startPage,
    // take: pageLimit,
  });

  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const validation = schema.safeParse(body);
  if (!validation.success)
    return NextResponse.json("Invalid Data", { status: 400 });

  try {
    await connectToDB();

    // find if user already exists -- Email is already being used or not.

    const user = await prisma.user.findUnique({
      where: { email: body.email },
    });

    if (user)
      return NextResponse.json(
        {
          error: "Email is already being used",
        },

        { status: 400 }
      );

    const hashedPassword = await bcrypt.hash(body.password, 10);
    const newUser = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: hashedPassword,
        role: body.role,
        organization: body.organization,
      },
    });
    return NextResponse.json(
      {
        message: "user Successfully Created",
        ...newUser,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        message: "server Error",
        ...error,
      },
      { status: 401 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
