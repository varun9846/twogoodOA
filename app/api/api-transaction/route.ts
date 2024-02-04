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
  let transactionDateTimeStart =
    request.nextUrl.searchParams.get("transactionDateTimeStart") || "";
  let transactionDateTimeEnd =
    request.nextUrl.searchParams.get("transactionDateTimeEnd") || "";
  console.log(page, limit, vlan);
  let params;

  if (vlan) {
    params = {
      page,
      limit,
      vlan,
      transactionDateTimeStart,
      transactionDateTimeEnd,
    };
  }

  if (!vlan || vlan == null) {
    params = {
      page,
      limit,
      Order: "des",
      transactionDateTimeStart,
      transactionDateTimeEnd,
    };
  }

  console.log(params);
  let tokenValue: string | undefined;
  let transactionData;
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
      .get(`${process.env.API_URL}/sites/all/transactions`, {
        params,
        headers: {
          Authorization: tokenValue,
          "Content-Type": "application/json;charset=utf-8",
        },
      })
      .then((res) => {
        transactionData = res.data;
        // console.log(res.data);
      });

    return NextResponse.json(
      {
        // message: "user Successfully Created",
        transactionData,
        // tokenValue,
      },
      { status: 201 }
    );
    // console.log(tokenValue);

    // console.log(users);
  } catch (error) {
    return NextResponse.json({
      message: "something went wrong",
      ...error,
    });
  }
}
