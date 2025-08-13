import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { LoginSchema } from "@/app/core/models/schemas";
import { signIn, signOut } from "@/auth";
import logIncomingRequests from "../../_dto/api/logIncomingRequests";
import { DEFAULT_LOGOUT_REDIRECT } from "@/routes";
import { AuthError } from "next-auth";

export async function GET() {
  const out = await signOut({ redirectTo: DEFAULT_LOGOUT_REDIRECT });
  console.log("Out", out);
}
