import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { LoginSchema } from "@/app/core/models/schemas";
// import { signIn } from "@/auth";
import logIncomingRequests from "../../_dto/api/logIncomingRequests";
// import { redirect } from "next/dist/server/api-utils";
// import { DEFAULT_LOGIN_REDIRECT } from "@/routes";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    // logIncomingRequests(request);

    const response = new ResponseDTO();
    try {

        const requestBody = LoginSchema.parse(await request.json());
        const { email, password } = requestBody;

        // const user = await signIn("credentials", {
        //         email,
        //         password,
        //         redirectTo: DEFAULT_LOGIN_REDIRECT
        //     }
        // )

        // response.setData(user);

    } catch (error) {
        // response.handleError(error, request);
        // throw error;
    }
    return NextResponse.json(response, { status: response.statusCode });
}