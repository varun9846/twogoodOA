// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/client";
import moment from "moment";
const fs = require("fs");
const path = require("path");
const jsoncsv = require('json-csv');
import { getReportByOS } from "@/app/api/ASPHelper/Apis";

async function writeCsv(data, options) {
  try {
    let result = await jsoncsv.buffered(data, options)
    console.log(result)
    return result;
  } catch (err) {
    console.error(err)
  }
}

export async function POST(
  request: NextRequest,
  response: NextResponse
) {

  try {

    // ####### params with sessionStartDateTimeStart ###############
    let params = {
      startDate: "2024-03-01",
      endDate: "2024-03-05"
    };

    let report = await getReportByOS(params);

    const options = {
      fields: [
        {
          name: 'name',
          label: 'Device'
        },
        {
          name: 'y',
          label: 'Total Count'
        }
        // },
        // {
        //   name: 'color',
        //   label: 'Color'
        // }
      ]
    }
    
    let resultInCSV = await writeCsv(report, options);

    let date = moment.utc().format("YYYY-MM-DD HH:mm");
    let stillUtc = moment.utc(date).toDate();
    let formatedDateTime = moment(stillUtc)
    .local()
    .format("YYYY_MMM_DD_HH_mm")
    .replace(
      moment(stillUtc).format("MMM"),
      moment(stillUtc).format("MMM").toUpperCase()
    );
  
    let finalFileNameWithDate = `LASt_24_HOUR_BY_OS_${formatedDateTime}.csv`;
    const localDirNameWindows = path.join("D:\\Projects\\testCSVReports", finalFileNameWithDate);
    const productionDirNameLinux = path.join(
      "/data/appReports",
      finalFileNameWithDate
    );
    const targetDirectory =
      process.env.NODE_ENV === "production"
        ? productionDirNameLinux
        : localDirNameWindows;

    await fs.writeFileSync(targetDirectory, resultInCSV, "utf-8", (err) => {
      if (err) console.log(err);
      else console.log("Data saved");
    });

    return NextResponse.json(
      {
        message: "OS Report CSV Generated",
        targetDirectory
      },
      { status: 201 }
    );

  } catch (error) {
    console.log(error);
    return NextResponse.json({
      message: "Something went wrong",
      ...error,
    });
  } finally {
    await prisma.$disconnect();
  }
}