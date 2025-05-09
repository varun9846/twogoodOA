// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import ResponseDTO from "@/app/api/_dto/api/response";
import { connectMysql, db } from "@/app/db/prisma/mysql";
import { promises as fs } from "fs";
import path from "path";
import sharp from "sharp";
import { StopError } from "@/app/core/utils/utils";

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest, nextResponse: NextResponse) {
    const response = new ResponseDTO();
    try {
        await connectMysql();

        const IMAGE_UPLAOD_DIR = process.env.IMAGE_UPLAOD_DIR;
        const IMAGE_URL = process.env.IMAGE_URL;
        if (!IMAGE_UPLAOD_DIR || !IMAGE_URL) throw new Error("IMAGE_UPLAOD_DIR or IMAGE_URL env variable is not set!");

        const formData = await request.formData();
        const image = formData.get('image') as File | null;
        const imageName = formData.get('imageName') as string | null;
        const serverIp = formData.get('serverIp') as string | null;
        const userId = formData.get('userId') as string | null;

        if (!imageName) {
            throw new StopError('imageName is required');
        }
        if (!userId) {
            throw new StopError('userId is required');
        }
        if (!image) {
            throw new StopError("Image file is required.");
        }

        const ext = path.extname(image.name).toLowerCase();
        const allowedExtensions = [".jpg", ".jpeg", ".png", ".ico"];

        if (!allowedExtensions.includes(ext)) {
        throw new StopError("Unsupported file type. Only JPG, JPEG, PNG and ICO are allowed.");
        }

        // Set initial database entry with "Pending" status
        const newImageEntry = await db.images.create({
            data: {
                imagePath: "", // to be updated after saving
                serverIp: serverIp,
                imageURL: "", // to be updated
                userId: userId,
                imageName: imageName,
                dimension: "",
                size: 0,
                status: "pending",
                uploadAt: new Date(),
            }
        });

        const imageFileName = `${newImageEntry.id}_${image.name}`;
        const savePath = path.join(IMAGE_UPLAOD_DIR, imageFileName);
        const imageURL = IMAGE_URL + imageFileName;
        
        // Update status to inProgress
        await db.images.update({
            where: { id: newImageEntry.id },
            data: { status: "inProgress" }
        });

        // Convert the file to buffer
        const imageBuffer = Buffer.from(await image.arrayBuffer());

        // Ensure the upload directory exists
        await fs.mkdir(path.dirname(savePath), { recursive: true });

        // Save the image to disk
        await fs.writeFile(savePath, imageBuffer);

        // Extract dimensions using sharp
        const savedImage = sharp(savePath);
        const metadata = await savedImage.metadata();

        const dimensions = `${metadata.width}x${metadata.height}`;
        let size = metadata.size || 0;
        if (size == 0) {
            // Get the file size using fs.stat
            const fileStats = await fs.stat(savePath);
            size = fileStats.size;
        }

        // Update database with the final details
        const updatedImageEntry = await db.images.update({
            where: { id: newImageEntry.id },
            data: {
                imagePath: savePath,
                imageURL: imageURL,
                dimension: dimensions,
                size: size,
                status: "uploaded",
            }
        });

        response.setData({
            image: updatedImageEntry
        });

    } catch (error) {
        console.error(error);
        response.handleError(error, request);
    } finally {
        await db.$disconnect();
    }

    return NextResponse.json(response, { status: response.statusCode });
}
