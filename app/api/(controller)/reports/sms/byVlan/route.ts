// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { connectMysql } from "@/app/db/prisma/mysql";
import prisma from "@/prisma/client";
import moment from "moment";
import { sendMail } from "@/app/core/services/mailService";
const fs = require("fs");
const path = require("path");
const jsoncsv = require('json-csv');
const countryCodesJson = require('@/app/core/json/countryCodes.json');

import { getSentCount, getFailedCount, getQueueCount, getCountryWiseCountOfOutbox, getCountryWiseCountOfUnsent, getSMSSummaryOutbox, getSMSSummaryUnsent } from "@/app/api/sendQuick/methods";
import { forEach } from "lodash";
import { error, table } from "console";
import { constants } from "buffer";

async function writeCsv(data, options) {
  try {
    let result = await jsoncsv.buffered(data, options)
    console.log(result)
    return result;
  } catch (err) {
    console.error(err)
  }
}

async function getVlanById(id) {
  await connectMysql();
  const vlans = await prisma.vlan.findMany();
  const foundObject = vlans.find(obj => obj.vlan == id);
  return foundObject ? foundObject.vlanName : "";
}

function findByCountryAndUpdate(rawReportJson, countryName, failedCount) {
  let isFoundFlag = false;  
  rawReportJson.map(d => {
    if (d.Country_Name == countryName) {
        isFoundFlag = true;
        d.Total_SMS_Sent = d.Total_SMS_Sent + (failedCount || 0);
        let percentage = 0;
        if (d.Total_SMS_Sent > 0 && d.Total_SMS_Received > 0) {
          percentage = ((d.Total_SMS_Received * 100) / d.Total_SMS_Sent);
          if (percentage > 0) {
            percentage = Math.round((percentage + Number.EPSILON) * 100) / 100;
          }
        }
        d['Total_Percentage_(%)'] = percentage;
    }
  });

  if (!isFoundFlag) {
    rawReportJson.push({
      Country_Name: countryName,
      Total_SMS_Sent: failedCount,
      Total_SMS_Received: 0,
      ['Total_Percentage_(%)']: 0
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

function generateEmailTables(data, vlanName) {

  const date = moment().format("ddd MMM DD HH:mm:ss [GST] YYYY");

  let itemRows = ``;
  const totals = {
    count: 0,
    totalSent: 0,
    totalReceived: 0,
    percentage: 0
  };

  if (data != null && data.length > 0) {
    totals.count = data.length;
    data.forEach((d) => {
      totals.totalSent += (d.Total_SMS_Sent || 0);
      totals.totalReceived += (d.Total_SMS_Received || 0);
      itemRows +=  `
          <tr>
              <td style="border: solid rgb(0, 99, 165) 1pt; border-top: none; padding: 6pt 6pt 6pt 6pt">
                  <p class="" style="margin: 0in;">
                      <span class="font" style="font-family:Aptos, sans-serif">
                          <span class="size" style="font-size: 12pt; margin: 0in;">
                              ${d.Country_Name || ''}
                          </span>
                      </span>
                      <br>
                  </p>
              </td>
              <td style="border-top: none; border-left: none; border-bottom: solid rgb(0, 99, 165) 1pt; border-right: solid rgb(0, 99, 165) 1pt; padding: 6pt 6pt 6pt 6pt">
                  <p class="" style="margin: 0in;">
                      <span class="font" style="font-family:Aptos, sans-serif">
                          <span class="size" style="font-size: 12pt; margin: 0in;">
                            ${d.Total_SMS_Sent || 0}
                          </span>
                      </span>
                      <br>
                  </p>
              </td>
              <td style="border-top: none; border-left: none; border-bottom: solid rgb(0, 99, 165) 1pt; border-right: solid rgb(0, 99, 165) 1pt; padding: 6pt 6pt 6pt 6pt">
                  <p class="" style="margin: 0in;">
                      <span class="font" style="font-family:Aptos, sans-serif">
                          <span class="size" style="font-size: 12pt; margin: 0in;">
                            ${d.Total_SMS_Received || 0}
                          </span>
                      </span>
                      <br>
                  </p>
              </td>
              <td style="border-top: none; border-left: none; border-bottom: solid rgb(0, 99, 165) 1pt; border-right: solid rgb(0, 99, 165) 1pt; padding: 6pt 6pt 6pt 6pt">
                  <p class="" style="margin: 0in;">
                      <span class="font" style="font-family:Aptos, sans-serif">
                          <span class="size" style="font-size: 12pt; margin: 0in;">
                            ${d['Total_Percentage_(%)'] || 0}
                          </span>
                      </span>
                      <br>
                  </p>
              </td>
          </tr>
      `;
    });

    if (totals.totalSent > 0 && totals.totalReceived > 0) {
      totals.percentage = (( totals.totalReceived * 100 ) / totals.totalSent )
      if (totals.percentage > 0) {
        totals.percentage = Math.round((totals.percentage + Number.EPSILON) * 100) / 100;
      }
    }

  }

  const totalRow = `
    <tr>
      <td style="border: solid rgb(0, 99, 165) 1pt; border-top: none; padding: 6pt 6pt 6pt 6pt">
          <p class="" style="margin: 0in;">
              <span class="font" style="font-family:Aptos, sans-serif">
                  <span class="size" style="font-size: 12pt; margin: 0in;">
                      Total :
                  </span>
              </span>
              <br>
          </p>
      </td>
      <td style="border-top: none; border-left: none; border-bottom: solid rgb(0, 99, 165) 1pt; border-right: solid rgb(0, 99, 165) 1pt; padding: 6pt 6pt 6pt 6pt">
          <p class="" style="margin: 0in;">
              <span class="font" style="font-family:Aptos, sans-serif">
                  <span class="size" style="font-size: 12pt; margin: 0in;">
                      ${totals.totalSent || 0}
                  </span>
              </span>
              <br>
          </p>
      </td>
      <td style="border-top: none; border-left: none; border-bottom: solid rgb(0, 99, 165) 1pt; border-right: solid rgb(0, 99, 165) 1pt; padding: 6pt 6pt 6pt 6pt">
          <p class="" style="margin: 0in;">
              <span class="font" style="font-family:Aptos, sans-serif">
                  <span class="size" style="font-size: 12pt; margin: 0in;">
                    ${totals.totalReceived || 0}
                  </span>
              </span>
              <br>
          </p>
      </td>
      <td style="border: solid rgb(0, 99, 165) 1pt; border-left: none; padding: 6pt 6pt 6pt 6pt">
          <p class="" style="margin: 0in;">
              <span class="font" style="font-family:Aptos, sans-serif">
                  <span class="size" style="font-size: 12pt; margin: 0in;">
                    ${ totals.percentage || 0}
                  </span>
              </span>
              <br>
          </p>
      </td>
  </tr>
  `;


  const countryWiseTable = `
    <table class="x_1110731119MsoNormalTable" border="1" cellspacing="0" cellpadding="0" width="100%" style="width: 100%; border-collapse: collapse">
      <tbody>
          <tr>
              <td colspan="3" style="border: solid rgb(0, 99, 165) 1pt; padding: 6pt 6pt 6pt 6pt">
                  <p class="" style="margin: 0in;">
                      <span class="font" style="font-family:Aptos, sans-serif">
                          <span class="size" style="font-size: 12pt; margin: 0in;">
                              Last '24' Hour SMS Report,
                              <b>
                                  Vlan : ${vlanName}
                              </b>
                          </span>
                      </span>
                      <br>
                  </p>
              </td>
          </tr>
          <!-- Total Row -->
          ${totalRow}
          <!-- Total Row Ends -->

          <!-- Header Row -->
          <tr>
              <td style="border-right: 1pt solid rgb(0, 99, 165); border-bottom: 1pt solid rgb(0, 99, 165); border-left: 1pt solid rgb(0, 99, 165); border-image: initial; border-top: none; background: rgb(0, 99, 165); padding: 6pt;">
                  <p class="" style="margin: 0in;">
                      <span class="font" style="font-family:Aptos, sans-serif">
                          <span class="size" style="font-size: 12pt; margin: 0in;">
                              <span class="colour" style="color: white;">
                                  Country Name
                              </span>
                          </span>
                      </span>
                      <br>
                  </p>
              </td>
              <td style="border-top: none; border-left: none; border-bottom: 1pt solid rgb(0, 99, 165); border-right: 1pt solid rgb(0, 99, 165); background: rgb(0, 99, 165); padding: 6pt;">
                  <p class="" style="margin: 0in;">
                      <span class="font" style="font-family:Aptos, sans-serif">
                          <span class="size" style="font-size: 12pt; margin: 0in;">
                              <span class="colour" style="color: white;">
                                  Total SMS Sent
                              </span>
                          </span>
                      </span>
                      <br>
                  </p>
              </td>
              <td style="border-top: none; border-left: none; border-bottom: 1pt solid rgb(0, 99, 165); border-right: 1pt solid rgb(0, 99, 165); background: rgb(0, 99, 165); padding: 6pt;">
                  <p class="" style="margin: 0in;">
                      <span class="font" style="font-family:Aptos, sans-serif">
                          <span class="size" style="font-size: 12pt; margin: 0in;">
                              <span class="colour" style="color: white;">
                                  Total SMS Received
                              </span>
                          </span>
                      </span>
                      <br>
                  </p>
              </td>
              <td style="border-top: none; border-left: none; border-bottom: 1pt solid rgb(0, 99, 165); border-right: 1pt solid rgb(0, 99, 165); background: rgb(0, 99, 165); padding: 6pt;">
                  <p class="" style="margin: 0in;">
                      <span class="font" style="font-family:Aptos, sans-serif">
                          <span class="size" style="font-size: 12pt; margin: 0in;">
                              <span class="colour" style="color: white;">
                                  Total Percentage(%)
                              </span>
                          </span>
                      </span>
                      <br>
                  </p>
              </td>
          </tr>
          <!-- Header Row Ends-->

          <!-- Item Row -->
            ${itemRows}          
          <!-- Item Row Ends-->

          <!-- Total Row -->
            ${totalRow}
          <!-- Total Ends -->

      </tbody>
    </table>
  `;

  // Summary Table
  const summaryTable = `
  <table class="x_1110731119MsoNormalTable" border="1" cellspacing="0" cellpadding="0" width="100%" style="width: 100%; border-collapse: collapse">
    <tbody>
        <tr>
            <td width="50%" colspan="2" valign="top" style="width: 50%; border: 1pt solid rgb(0, 99, 165); background: rgb(0, 99, 165); padding: 6pt;">
                <p class="" style="margin: 0in;">
                    <span class="font" style="font-family:Aptos, sans-serif">
                        <span class="size" style="font-size: 12pt; margin: 0in;">
                            <b>
                                <span class="colour" style="color: white;">
                                    Date : ${date}
                                </span>
                            </b>
                            <span class="colour" style="color: white;">
                            </span>
                        </span>
                    </span>
                    <br>
                </p>
            </td>
        </tr>
        <tr>
            <td style="border: solid rgb(0, 99, 165) 1pt; border-top: none; padding: 6pt 6pt 6pt 6pt">
                <p class="" style="margin: 0in;">
                    <span class="font" style="font-family:Aptos, sans-serif">
                        <span class="size" style="font-size: 12pt; margin: 0in;">
                            <b>
                                Summary
                            </b>
                        </span>
                    </span>
                    <br>
                </p>
            </td>
            <td style="border-top: none; border-left: none; border-bottom: solid rgb(0, 99, 165) 1pt; border-right: solid rgb(0, 99, 165) 1pt; padding: 6pt 6pt 6pt 6pt">
                <table class="x_1110731119MsoNormalTable" border="1" cellspacing="0" cellpadding="0" width="100%" style="width: 100%; border-collapse: collapse">
                    <tbody>
                        <tr>
                            <td style="border: 1pt solid rgb(0, 99, 165); background: rgb(0, 99, 165); padding: 6pt;">
                                <p class="" style="margin: 0in;">
                                    <span class="font" style="font-family:Aptos, sans-serif">
                                        <span class="size" style="font-size: 12pt; margin: 0in;">
                                            <b>
                                                <span class="colour" style="color: white;">
                                                    Location
                                                </span>
                                            </b>
                                            <span class="colour" style="color: white;">
                                            </span>
                                        </span>
                                    </span>
                                    <br>
                                </p>
                            </td>
                            <td style="border-top: 1pt solid rgb(0, 99, 165); border-right: 1pt solid rgb(0, 99, 165); border-bottom: 1pt solid rgb(0, 99, 165); border-image: initial; border-left: none; background: rgb(0, 99, 165); padding: 6pt;">
                                <p class="" style="margin: 0in;">
                                    <span class="font" style="font-family:Aptos, sans-serif">
                                        <span class="size" style="font-size: 12pt; margin: 0in;">
                                            <b>
                                                <span class="colour" style="color: white;">
                                                    SMS Sent
                                                </span>
                                            </b>
                                            <span class="colour" style="color: white;">
                                            </span>
                                        </span>
                                    </span>
                                    <br>
                                </p>
                            </td>
                            <td style="border-top: 1pt solid rgb(0, 99, 165); border-right: 1pt solid rgb(0, 99, 165); border-bottom: 1pt solid rgb(0, 99, 165); border-image: initial; border-left: none; background: rgb(0, 99, 165); padding: 6pt;">
                                <p class="" style="margin: 0in;">
                                    <span class="font" style="font-family:Aptos, sans-serif">
                                        <span class="size" style="font-size: 12pt; margin: 0in;">
                                            <b>
                                                <span class="colour" style="color: white;">
                                                    SMS Received
                                                </span>
                                            </b>
                                            <span class="colour" style="color: white;">
                                            </span>
                                        </span>
                                    </span>
                                    <br>
                                </p>
                            </td>
                            <td style="border-top: 1pt solid rgb(0, 99, 165); border-right: 1pt solid rgb(0, 99, 165); border-bottom: 1pt solid rgb(0, 99, 165); border-image: initial; border-left: none; background: rgb(0, 99, 165); padding: 6pt;">
                                <p class="" style="margin: 0in;">
                                    <span class="font" style="font-family:Aptos, sans-serif">
                                        <span class="size" style="font-size: 12pt; margin: 0in;">
                                            <b>
                                                <span class="colour" style="color: white;">
                                                    Percentage(%)
                                                </span>
                                            </b>
                                            <span class="colour" style="color: white;">
                                            </span>
                                        </span>
                                    </span>
                                    <br>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td style="border: solid rgb(0, 99, 165) 1pt; border-top: none; padding: 6pt 6pt 6pt 6pt">
                                <p class="" style="margin: 0in;">
                                    <span class="font" style="font-family:Aptos, sans-serif">
                                        <span class="size" style="font-size: 12pt; margin: 0in;">
                                            ${vlanName}
                                        </span>
                                    </span>
                                    <br>
                                </p>
                            </td>
                            <td style="border-top: none; border-left: none; border-bottom: solid rgb(0, 99, 165) 1pt; border-right: solid rgb(0, 99, 165) 1pt; padding: 6pt 6pt 6pt 6pt">
                                <p class="" style="margin: 0in;">
                                    <span class="font" style="font-family:Aptos, sans-serif">
                                        <span class="size" style="font-size: 12pt; margin: 0in;">
                                            ${totals.totalSent || 0}
                                        </span>
                                    </span>
                                    <br>
                                </p>
                            </td>
                            <td style="border-top: none; border-left: none; border-bottom: solid rgb(0, 99, 165) 1pt; border-right: solid rgb(0, 99, 165) 1pt; padding: 6pt 6pt 6pt 6pt">
                                <p class="" style="margin: 0in;">
                                    <span class="font" style="font-family:Aptos, sans-serif">
                                        <span class="size" style="font-size: 12pt; margin: 0in;">
                                          ${totals.totalReceived || 0}
                                        </span>
                                    </span>
                                    <br>
                                </p>
                            </td>
                            <td style="border-top: none; border-left: none; border-bottom: solid rgb(0, 99, 165) 1pt; border-right: solid rgb(0, 99, 165) 1pt; padding: 6pt 6pt 6pt 6pt">
                                <p class="" style="margin: 0in;">
                                    <span class="font" style="font-family:Aptos, sans-serif">
                                        <span class="size" style="font-size: 12pt; margin: 0in;">
                                          ${totals.percentage || 0}
                                        </span>
                                    </span>
                                    <br>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </td>
        </tr>
    </tbody>
  </table>
  `;

  return { countryWiseTable, summaryTable };
}

// To Generate SMS Summary and Country wise report for 24 hours each
export async function POST(
  request: NextRequest,
  response: NextResponse
) {

  let requestData;
  try {
    requestData = await request.json();
    if (!requestData.vlanId || requestData.vlanId == null || requestData.vlanId <= 0 || requestData.vlanId == "" ) {
        throw Error("VlanId Required");
    }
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

    const vlanName = await getVlanById(requestData.vlanId);

    // Adjusting hours 4 as sendquick db time is 4 hours ahead
    let startTime = moment().subtract(1, 'day').add(4, 'hours');
    let endTime = moment(startTime).add(24, 'hours');

    if ( requestData.startDateTime && requestData.endDateTime) {
        startTime = moment(requestData.startDateTime, 'YYYY-MM-DD HH:mm:ss').add(4, 'hours');
        endTime = moment(requestData.endDateTime, 'YYYY-MM-DD HH:mm:ss').add(4, 'hours');        
    }
    
    console.log({startTime, endTime});

    // Format start and end time as required for your query
    const formattedStartTime = startTime.format('YYYY-MM-DD HH:mm:ss');
    const formattedEndTime = endTime.format('YYYY-MM-DD HH:mm:ss');

    // // Fetching Data From Senquick DB
    const outboxCount = await getCountryWiseCountOfOutbox({formattedStartTime, formattedEndTime, vlanId: requestData.vlanId, countryCodesJson: JSON.stringify(countryCodesJson) });
    const unsentCount = await getCountryWiseCountOfUnsent({formattedStartTime, formattedEndTime, vlanId: requestData.vlanId, countryCodesJson: JSON.stringify(countryCodesJson) });

    const rawReportJson = [];

    if (outboxCount != null && outboxCount.length > 0) {
      outboxCount.map((d) => {
        const countryName = d.country_name != null ? d.country_name : "";
        const sentCount = d.count_msgs != null ? parseInt(d.count_msgs) : 0;
        rawReportJson.push({
          Country_Name: countryName,
          Total_SMS_Sent: sentCount,
          Total_SMS_Received: sentCount,
          ['Total_Percentage_(%)']: 100
        });
      });
    }

    if (unsentCount != null && unsentCount.length > 0) {
      unsentCount.map((d) => {
        const countryName = d.country_name != null ? d.country_name : "";
        const failedCount = d.count_msgs != null ? parseInt(d.count_msgs) : 0;
        findByCountryAndUpdate(rawReportJson, countryName, failedCount);
      });
    }
    
    // let maillist = [
    //   "salman@simpra.om",
    // ];

    // await sendMail(
    //   "24Hr SMS Report",
    //   maillist,
    //   generateCountryWiseSMSTable(rawReportJson)
    // );
   const rawHtml = generateEmailTables(rawReportJson, vlanName);
    return new NextResponse(
      `
        ${rawHtml.summaryTable}
        <br>
        <br>
        ${rawHtml.countryWiseTable}
      `,
      { status: 201, headers: { 'content-type': 'text/html' } },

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