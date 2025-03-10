import { NextRequest, NextResponse } from "next/server";
import { callAuth } from "../AuthHelper";
import ResponseDTO from "@/app/api/_dto/api/response";

export async function POST(request: NextRequest) {
  const response = new ResponseDTO();
  try {
    const { filter } = await request.json();
    const res = await callAuth({ reportType: "history", filter });
    response.setData(res?.data || []);
  } catch (err) {
    response.handleError(err, request);
  }
  return NextResponse.json(response, { status: response.statusCode });
}
