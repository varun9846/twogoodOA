// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/app/db/prisma/mysql/connect";
import prisma from "@/prisma/client";
import moment from "moment";
import { sendMail } from "../../../core/services/mailService";
const fs = require("fs");
const path = require("path");
const jsoncsv = require('json-csv');

import { getSentCount, getFailedCount, getQueueCount } from "../../../../sendQuick/methods";

async function writeCsv(data, options) {
  try {
    let result = await jsoncsv.buffered(data, options)
    console.log(result)
    return result;
  } catch (err) {
    console.error(err)
  }
}

function getVlanById(vlans, id) {
  const foundObject = vlans.find(obj => obj.vlan == id);
  return foundObject ? foundObject.vlanName : "";
}

function findByVlanAndUpdate(rawReportJson, vlanId, vlanName, { failedCount = 0, qCount = 0 }) {
  let isFoundFlag = false;  
  rawReportJson.map(d => {
    if (d.vlan == vlanId) {
        isFoundFlag = true;
        d.Total_SMS = d.Total_SMS + ((failedCount || qCount) || 0);
        d.SMS_Failed = failedCount || d.SMS_Failed;
        d.SMS_In_Queue = qCount || d.SMS_In_Queue;
    }
  });

  if (!isFoundFlag) {
      rawReportJson.push({
        vlan: vlanId,
        location: vlanName,
        Total_SMS: ((failedCount || qCount) || 0),
        SMS_Sent: 0,
        SMS_Failed: (failedCount || 0),
        SMS_In_Queue: (qCount || 0)
      });
  }

  return rawReportJson;

}

function getVlanNameandId(d, vlans) {
  let vlanId = d.vlan_id;
  if (vlanId != null && vlanId.length > 0) {
    vlanId = vlanId.replace(/^eth0\./, '');
  }
  const vlanName = getVlanById(vlans, vlanId);
  return { vlanId, vlanName };
}

// This will give sms summery report for all vlans
export async function POST(
  request: NextRequest,
  response: NextResponse
) {

  let requestData;
  try {
    requestData = await request.json();
  } catch (error) {
    return NextResponse.json( { message: "Invalid request!" }, { status: 403 } );
  }

  // Check if 'id' is present in the request and if it matches the environment variable
  if ( !requestData || !requestData.id || requestData.id !== process.env.API_REPORT_AUTH_STRING ) {
    return NextResponse.json(
      { message: "Auth String Not Found!" },
      { status: 403 }
    );
  }

  try {


    // ###################### FETCH VLANS FROM DATABASE ################################
    // Connect to DB to fetch the Vlans Tabls to compare the vlanId and fetch vlanName from the DB for the specific vlan for the csvFile for Omantel.
    await connectToDB();
    const vlans = await prisma.vlan.findMany();

    // Adjusting hours 4 as sendquick db time is 4 hours ahead
    const startTime = moment().subtract(1, 'day').add(4, 'hours');
    const endTime = moment(startTime).add(24, 'hours');
    // Format start and end time as required for your query
    const formattedStartTime = startTime.format('YYYY-MM-DD HH:mm:ss');
    const formattedEndTime = endTime.format('YYYY-MM-DD HH:mm:ss');    

    const sent = await getSentCount({formattedStartTime, formattedEndTime});
    const failed = await getFailedCount({formattedStartTime, formattedEndTime});
    const inQueue = await getQueueCount({formattedStartTime, formattedEndTime});

    const rawReportJson = [];

    if (sent != null && sent.length > 0) {
      sent.map((d) => {
        const { vlanId, vlanName } = getVlanNameandId(d, vlans);
        const sentCount = d.sent_count != null ? parseInt(d.sent_count) : 0;
        rawReportJson.push({
          vlan: vlanId,
          location: vlanName,
          Total_SMS: sentCount,
          SMS_Sent: sentCount,
          SMS_Failed: 0,
          SMS_In_Queue: 0
        });
      });
    }

    if (failed != null && failed.length > 0) {
      failed.map((d) => {
        const { vlanId, vlanName } = getVlanNameandId(d, vlans);
        const failedCount = d.failed_count != null ? parseInt(d.failed_count) : 0;

        findByVlanAndUpdate(rawReportJson, vlanId, vlanName, { failedCount });
      });
    }

    if (inQueue != null && inQueue.length > 0) {
      inQueue.map((d) => {
        const { vlanId, vlanName } = getVlanNameandId(d, vlans);
        const qCount = d.q_count != null ? parseInt(d.q_count) : 0;

        findByVlanAndUpdate(rawReportJson, vlanId, vlanName, { qCount });
      });
    }

    const options = {
      fields: [
        {
          name: 'vlan',
          label: 'Vlan'
        },
        {
          name: 'location',
          label: 'Location'
        },
        {
          name: 'Total_SMS',
          label: 'Total SMS'
        },
        {
          name: 'SMS_Sent',
          label: 'SMS Sent'
        },
        {
          name: 'SMS_Failed',
          label: 'SMS Failed'
        },
        {
          name: 'SMS_In_Queue',
          label: 'SMS In Queue'
        }
      ]
    }
    
    let resultInCSV = await writeCsv(rawReportJson, options);

    let stillUtc = moment.utc(formattedEndTime).toDate();
    let formatedDateTime = moment(stillUtc)
    .local()
    .format("YYYY_MMM_DD_HH_mm")
    .replace(
      moment(stillUtc).format("MMM"),
      moment(stillUtc).format("MMM").toUpperCase()
    );
  
    let finalFileNameWithDate = `SMS_SUMMARY_REPORT_LAST_24_HOUR_BY_VLAN_${formatedDateTime}.csv`;
    const localDirNameWindows = path.join("D:\\Projects\\CSVReports", finalFileNameWithDate);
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
        message: "SMS_SUMMARY_REPORT_LAST_24_HOUR_BY_VLAN",
        targetDirectory
      },
      { status: 201 }
    );

  } catch (error) {

    console.log(error);

    // ##################### SEND EMAIL ON FAIL ##############################
    // let maillist = [
    //   "salman@simpra.om",
    //   "rajesh@simpra.om",
    //   "rohan@simpra.om",
    // ];

    // await sendMail(
    //   "Summery Report Created Failed",
    //   maillist,
    //   `Eror ${error}`
    // );

    return NextResponse.json({
      message: "something went wrong",
      ...error,
    });

  } finally {
    await prisma.$disconnect();
  }

}
