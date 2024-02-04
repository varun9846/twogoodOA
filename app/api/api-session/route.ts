import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/client";
// import { connectToDB } from "@/lib/helpers";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { getCookies } from "cookies-next";
// import axios from "axios";
import instance from "@/util/axiosInstance";

export async function GET(request: NextRequest, response: NextResponse) {
  // Pagination is configured in the front react Query and at the backend with in Prisma as well.
  let page = parseInt(request.nextUrl.searchParams.get("page") || "");
  let limit = parseInt(request.nextUrl.searchParams.get("limit") || "");
  let vlan = parseInt(request.nextUrl.searchParams.get("vlan") || "");
  let order = parseInt(request.nextUrl.searchParams.get("order") || "");
  console.log(page, limit, vlan);
  let params;

  if (vlan) {
    params = {
      page,
      limit,
      vlan,
      order,
    };
  }

  if (!vlan || vlan == null) {
    params = {
      page,
      limit,
      order,
    };
  }

  let tokenValue: string | undefined;
  let sessionData;
  const cookieStore = cookies();
  // const getCookie = getCookies("access_token");
  const APIToken = cookieStore.get("access_token");
  //   const nextAuthTokenFull = await cookieStore.get('next-auth.session-token')
  try {
    tokenValue = await APIToken?.value;
    console.log(`${tokenValue} API TOKEN from useSession hook PAGE`);
    // console.log(`NExt Auth Token ${tokenValue}`)

    if (!tokenValue) {
      const fetchToken = await instance
        .post(
          `${process.env.API_URL}/auth/token?orgId=${process.env.ASP_API_ORGID}&userId=${process.env.ASP_API_USERNAME}&password=${process.env.ASP_API_PASSWORD}`
        )
        .then((res) => {
          const { token, expires_in } = res.data;
          tokenValue = token;
          // return response.json(token);
        });
    }

    await instance
      .get(
        `${process.env.API_URL}/sites/${process.env.SITE_TOKEN_OMANTEL}/sessions`,
        {
          params,
          headers: {
            Authorization: tokenValue,
            "Content-Type": "application/json;charset=utf-8",
          },
        }
      )
      .then((res) => {
        sessionData = res.data;
      });

    return NextResponse.json(
      {
        // message: "user Successfully Created",
        sessionData,
        // tokenValue,
      },
      { status: 201 }
    );
    // console.log(tokenValue);

    // console.log(users);
  } catch (error) {
    console.log(error);
  }
}

// export async function POST(request: NextRequest) {
//   const body = await request.json();

//   const validation = schema.safeParse(body);
//   if (!validation.success)
//     return NextResponse.json(validation.error.errors, { status: 400 });

//   try {
//     await connectToDB();

//     // find if user already exists -- Email is already being used or not.

//     const user = await prisma.user.findUnique({
//       where: { email: body.email },
//     });

//     if (user)
//       return NextResponse.json(
//         {
//           error: "Email is already being used",
//         },

//         { status: 400 }
//       );

//     const hashedPassword = await bcrypt.hash(body.password, 10);
//     const newUser = await prisma.user.create({
//       data: {
//         name: body.name,
//         email: body.email,
//         password: hashedPassword,
//         role: body.role,
//       },
//     });
//     return NextResponse.json(
//       {
//         message: "user Successfully Created",
//         ...newUser,
//       },
//       { status: 201 }
//     );
//   } catch (error: any) {
//     NextResponse.json(
//       {
//         message: "server Error",
//         ...error,
//       },
//       { status: 401 }
//     );
//   } finally {
//     await prisma.$disconnect();
//   }
// }
