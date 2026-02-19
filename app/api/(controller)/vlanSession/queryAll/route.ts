import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { SearchSchema } from "@/app/core/models/schemas";
import { getSessionsVlansQueryAll } from "@/app/api/dataHubServer/methods";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    const requestBody = SearchSchema.parse(await request.json());
    const { page, pageSize, keyword, id } = requestBody;

    const { list, total, offset, limit } = await getSessionsVlansQueryAll({
      page,
      pageSize,
      keyword,
      lastId: id ? Number(id) : undefined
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
