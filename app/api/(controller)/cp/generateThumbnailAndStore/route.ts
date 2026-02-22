import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { GenerateThumbnailBodySchema } from "@/app/core/models/schemas";
// import logger from "@/app/core/logging/winston";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import fs from "fs/promises";
import puppeteer from "puppeteer";
import { StopError } from "@/app/core/utils/utils";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();
  try {
    await connectMysql();

    const requestBody = GenerateThumbnailBodySchema.parse(await request.json());
    const { htmlContent, id } = requestBody;

    let THUMBNAIL_DIR = process.env.THUMBNAIL_DIR;
    let THUMBNAIL_URL = process.env.THUMBNAIL_URL;

    if (!THUMBNAIL_DIR || !THUMBNAIL_URL) {
      throw new StopError(
        "THUMBNAIL_DIR or THUMBNAIL_URL env are not defined."
      );
    }
    const imageName = id + ".png";

    THUMBNAIL_URL += imageName;

    // Ensure directory exists
    await fs.mkdir(THUMBNAIL_DIR, { recursive: true });
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"]
    });
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" });
    await page.setViewport({ width: 390, height: 700 });
    await page.screenshot({
      // path: THUMBNAIL_DIR+imageName,
      fullPage: false
    });
    await browser.close();

    const updatedCP = await db.captivePortal.update({
      where: {
        id: id
      },
      data: {
        thumbnailURL: THUMBNAIL_URL
      }
    });

    response.setData({
      list: [updatedCP]
    });
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }
  return NextResponse.json(response, { status: response.statusCode });
}
