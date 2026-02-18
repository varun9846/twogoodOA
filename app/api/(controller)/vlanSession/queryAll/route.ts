import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema } from "@/app/core/models/schemas";
import { getCmsVlansNotInBackup } from "@/app/api/dataHubServer/methods";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    const requestBody = SearchSchema.parse(await request.json());
    const { page, pageSize, keyword } = requestBody;

    const { list, total, offset, limit } = await getCmsVlansNotInBackup({
      page,
      pageSize,
      keyword
    });

    response.setData({
      list,
      total,
      skip: offset,
      take: limit,
      noPagination: false
    });
  } catch (error) {
    response.handleError(error, request);
  }

  return NextResponse.json(response, { status: response.statusCode });
}
