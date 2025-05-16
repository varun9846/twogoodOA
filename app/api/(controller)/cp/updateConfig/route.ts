import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { CPSchema, VlanCreateSchema } from "@/app/core/models/schemas";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { HttpStatusCode } from "axios";
import { StopError } from "@/app/core/utils/utils";
import { Images, MediaType } from "@prisma/client";

export async function POST(request: NextRequest, nextResponse: NextResponse) {
  const response = new ResponseDTO();

  try {
    await connectMysql();

    const CPConfig = CPSchema.parse(await request.json());

    const cpId = CPConfig.cpId;
    const logo = CPConfig.logo;
    const favicon = CPConfig.favicon;
    const bgImage = CPConfig.bgImage || null;
    const sliderImages = CPConfig.slider?.enabled
      ? CPConfig.sliderImages || []
      : [];
    
    if (!logo || !favicon) {
      throw new StopError("Logo and Favicon are required");
    }

    const validateImage = (img) => img && img.id && img.imageURL;

    if (!validateImage(logo) || !validateImage(favicon)) {
      throw new StopError("Invalid media format for logo or favicon");
    }

    const sliderImagesURl = sliderImages.map((img) => {
      if (!validateImage(img)) {
        throw new StopError("Invalid media format for slider image");
      }
      return img.imageURL || "";
    });

    const configJson = {
      ...CPConfig,
      sliderImages: null,
      logo: logo.imageURL,
      favicon: favicon.imageURL,
      bgImage: bgImage?.imageURL || "",
      slider: {
        ...CPConfig.slider,
        images: sliderImagesURl,
      },
    };

    const result = await db.$transaction(async (tx) => {
      // 1. Update CaptivePortal config
      const cp = await tx.captivePortal.update({
        where: { id: cpId },
        data: {
          config: configJson,
        },
      });

      // 2. Delete old CPMedia
      await tx.cPMedia.deleteMany({
        where: { cpId: cp.id },
      });

      const newMediaRecords = [];

      // 3. Create new CPMedia records
      // newMediaRecords.push(
      //   await tx.cPMedia.create({
      //     data: {
      //       type: MediaType.logo,
      //       cpId: cp.id,
      //       media: {
      //         connect: { id: logo.id },
      //       },
      //     },
      //   })
      // );
      newMediaRecords.push(
        await tx.cPMedia.create({
          data: {
            type: MediaType.logo,
            cpId: cp.id,
            media: {
              create: {
                image: {
                  connect: { id: logo.id }
                }
              }
            },
          },
        })
      );

      // newMediaRecords.push(
      //   await tx.cPMedia.create({
      //     data: {
      //       type: MediaType.favicon,
      //       cpId: cp.id,
      //       media: {
      //         connect: { id: favicon.id },
      //       },
      //     },
      //   })
      // );
      newMediaRecords.push(
        await tx.cPMedia.create({
          data: {
            type: MediaType.favicon,
            cpId: cp.id,
            media: {
              create: {
                image: {
                  connect: { id: favicon.id }
                }
              }
            },
          },
        })
      );

      if (bgImage) {
        // newMediaRecords.push(
        //   await tx.cPMedia.create({
        //     data: {
        //       type: MediaType.bgImage,
        //       cpId: cp.id,
        //       media: {
        //         connect: { id: bgImage.id },
        //       },
        //     },
        //   })
        // );
        newMediaRecords.push(
          await tx.cPMedia.create({
            data: {
              type: MediaType.bgImage,
              cpId: cp.id,
              media: {
                create: {
                  image: {
                    connect: { id: bgImage.id }
                  }
                }
              },
            },
          })
        );
      }

      if (sliderImages.length > 0) {
        newMediaRecords.push(
          await tx.cPMedia.create({
            data: {
              type: MediaType.slider,
              cpId: cp.id,
              media: {
                create: sliderImages.map((img) => ({
                  image: {
                    connect: { id: img.id },
                  },
                })),
              },
            },
          })
        );
      }

      // Return final result from transaction
      return { cp, media: newMediaRecords };
    });

    response.setData(result);
  } catch (error) {
    response.handleError(error, request);
  } finally {
    await db.$disconnect();
  }

  return NextResponse.json(response, { status: response.statusCode });
}
