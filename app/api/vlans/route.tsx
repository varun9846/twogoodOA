import { NextRequest, NextResponse } from "next/server";
import schema from "./schema";
import prisma from "@/prisma/client";
import connectToDB from "@/app/db/prisma/mysql/connect";
import bcrypt from "bcrypt";

interface Body {
  vlanId: String;
  vlanName: String;
}

// ###### ######################### GET ALL VLANS WITHOUT ANY PARAMS #######################################################

// export async function GET(request: NextRequest) {
//   // Pagination is configured in the front react Query and at the backend with in Prisma as well.
//   let startPage = parseInt(request.nextUrl.searchParams.get("_start") || "1");
//   let pageLimit = parseInt(request.nextUrl.searchParams.get("_limit") || "20");
//   console.log(startPage, pageLimit);

//   const vlans = await prisma.vlan.findMany({
//     // skip: startPage,
//     // take: pageLimit,
//   });

//   console.log(vlans);
//   return NextResponse.json(vlans);
// }

// ################################# GET ALL VLANS OR SEARCH FOR VLAN WITH VLANID AND OR VLANNAME Params #######################################################

export async function GET(request: NextRequest) {
  try {
    // Extract query parameters
    const searchParams = request.nextUrl.searchParams;
    const vlanId = searchParams.get("vlanId");
    const vlanName = searchParams.get("vlanName");
    console.log(vlanName);

    let searchQuery = {};
    let conditions = [];

    if (vlanId) {
      conditions.push({ vlan: parseInt(vlanId) });
    }
    // below is awesome but it does not segregate the search with word by word
    // if (vlanName) {
    //   conditions.push({
    //     vlanName: {
    //       contains: vlanName,
    //       // mode: "insensitive", // For case-insensitive search
    //     },
    //   });
    // }

    // full extended search which will separate the words and then search for all

    if (vlanName) {
      // Split the search string into words
      const words = vlanName.split(" ");

      // Add a condition for each word
      words.forEach((word) => {
        if (word.trim() !== "") {
          conditions.push({
            vlanName: {
              contains: word,
              // mode: "insensitive",
            },
          });
        }
      });

      // Add a condition for the entire phrase
      conditions.push({
        vlanName: {
          contains: vlanName,
          // mode: "insensitive",
        },
      });
    }

    if (conditions.length > 0) {
      searchQuery = { OR: conditions };
    }

    // Perform the search
    const vlans = await prisma.vlan.findMany({
      where: searchQuery,
    });

    return NextResponse.json(vlans);
  } catch (error) {
    console.error("Error fetching VLANs:", error);
    return NextResponse.json(
      { error: "Error occurred during the search" },
      { status: 500 }
    );
  }
}

// export async function GET(request: NextRequest) {
//   // Extract query parameters
//   const searchParams = new URL(request.url).searchParams;
//   const vlanId = searchParams.get("vlanId") || null;
//   const vlanName = searchParams.get("vlanName") || null;

//   // Construct the search query
//   let searchQuery = [];
//   if (vlanId) {
//     searchQuery.push({ vlan: parseInt(vlanId) });
//   }
//   if (vlanName) {
//     searchQuery.push({
//       vlanName: {
//         contains: vlanName,
//         mode: "insensitive", // For case-insensitive search
//       },
//     });
//   }

//   // Perform the search
//   const vlans = await prisma.vlan.findMany({
//     where: {
//       OR: searchQuery,
//     },
//   });

//   if (vlans.length === 0)
//     return NextResponse.json(
//       { error: "No matching VLANs found" },
//       { status: 404 }
//     );

//   return NextResponse.json(vlans);
// }

// ###### Create new VLAN #######################################################

export async function POST(request: NextRequest) {
  let vlanId = request.nextUrl.searchParams.get("vlanId");
  let vlanName = request.nextUrl.searchParams.get("vlanName");
  let description = request.nextUrl.searchParams.get("description") || "";

  let params = {
    vlanId,
    vlanName,
    description,
  };
  // const body = await request.json();
  console.log(params);

  // const validation = schema.safeParse(body);
  const validationParams = schema.safeParse(params);
  if (!validationParams.success)
    return NextResponse.json("Invalid Data", { status: 400 });

  try {
    await connectToDB();

    // find if user already exists -- Email is already being used or not.

    const vlan = await prisma.vlan.findUnique({
      where: { vlan: parseInt(params.vlanId) },
    });

    if (vlan)
      return NextResponse.json(
        {
          error: "Vlan Already exist in DB",
        },

        { status: 400 }
      );

    // const hashedPassword = await bcrypt.hash(body.password, 10)
    const newVlan = await prisma.vlan.create({
      data: {
        vlan: parseInt(params.vlanId),
        vlanName: params.vlanName,
        description: params.description,
      },
    });
    return NextResponse.json(
      {
        message: "Vlan Successfully Created",
        ...newVlan,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        message: "server Error",
        ...error,
      },
      { status: 401 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
