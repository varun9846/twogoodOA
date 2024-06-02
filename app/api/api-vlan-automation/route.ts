import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
const path = require("path");
import { PrismaClient } from "@prisma/client";
import { connectMysql } from "@/app/db/prisma/mysql";

interface InterfaceVlan {
  key: number;
  value: string;
}

export async function POST(request: NextRequest) {
  let access_code = request.nextUrl.searchParams.get("access_code") || null;

  // Check if 'id' is present in the request and if it matches the environment variable
  if (
    !access_code ||
    access_code !== process.env.API_KIOSK_REQUEST_AUTH_STRING
  ) {
    return NextResponse.json(
      {
        message: "Auth String Not Found!",
      },
      { status: 403 }
    );
  }
  // Parse the form data
  try {
    const data = await request.formData();
    const file: File | null = (await data.get("file")) as unknown as File;
    if (!file) {
      return NextResponse.json({ success: false });
    }
    const bytes = await file.arrayBuffer();
    const buffer = await Buffer.from(bytes);
    const location = await path.join(__dirname, file.name);
    await fs.writeFileSync(location, buffer);
    console.log(`open ${location} to see the uploaded file`);
    const fileContents = fs.readFileSync(location, "utf8");
    const jsonData: InterfaceVlan[] = JSON.parse(fileContents);
    console.log(jsonData);
    // console.log(file);

    // Read and parse the file (assuming JSON for this example)
    // const location = await path.join(__dirname, file);
    // const fileContents = fs.readFileSync(location, "utf8");
    // const vlans = JSON.parse(fileContents);
    // console.log(vlans);
    // Insert data into the database
    const prisma = new PrismaClient();
    await connectMysql();

    // we cant use map function easily below, but the for loop is quiet straight forward with awai ... it works well.
    for (let data of jsonData) {
      await prisma.vlan.upsert({
        where: {
          vlan: ""+data.key,
        },
        update: {
          vlanName: ""+data.value,
        },
        create: {
          vlan: ""+data.key,
          vlanName: ""+data.value,
        },
      });
    }
    // );

    // console.log(vlan2DB);

    // Delete the file after processing
    fs.unlink(location, (err) => {
      if (err) {
        console.error("Error deleting the file:", err);
      } else {
        console.log("File deleted successfully");
      }
    });

    return NextResponse.json(
      {
        message: "file is uploaded and records are saved to DB!",
        success: true,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        message: "Error occured In Backend! check the error message",
        success: false,
        error,
      },
      { status: 500 }
    );
  }
}
