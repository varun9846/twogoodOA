import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "../../_dto/api/response";
import { LoginSchema } from "@/core/models/schemas";
import logger from "@/core/logging/winston";

export async function POST( request: NextRequest, nextResponse: NextResponse) {
    
    const response = new ResponseDTO();
    try {
        const requestBody = LoginSchema.parse(await request.json());

        logger.info(requestBody);

        response.setData(requestBody);
    } catch (error) {
        response.handleError(error, request);
    }
    return NextResponse.json(response, { status: response.statusCode });
}