import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { LoginSchema } from "@/app/core/models/schemas";
import { signIn } from "@/auth";
import logIncomingRequests from "../../_dto/api/logIncomingRequests";
import { AuthError } from "next-auth";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    // logIncomingRequests(request);

    const response = new ResponseDTO();
    try {

        const requestBody = LoginSchema.parse(await request.json());
        const { email, password } = requestBody;

        const user = await signIn("credentials", {
                email,
                password
            }
        )
        console.log("From APi", user);
        response.setData(user);

    } catch (error) {
        console.error(error);
        response.handleError("Invalid Credentials", request);
    }
    return NextResponse.json(response, { status: response.statusCode });
}