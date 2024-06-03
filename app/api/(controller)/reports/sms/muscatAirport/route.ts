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
import { table } from "console";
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

function getVlanById(vlans, id) {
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

function generateEmailTables(data) {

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
                              New Airport : Last '24' Hour International SMS Report,
                              <b>
                                  Vlan : Muscat International Airport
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
                                            Muscat International Airport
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
    await connectMysql();
    const MuscatAirportVlanId = 389;

    // Adjusting hours 4 as sendquick db time is 4 hours ahead
    const startTime = moment().subtract(1, 'day').add(4, 'hours');
    const endTime = moment(startTime).add(24, 'hours');
    // Format start and end time as required for your query
    const formattedStartTime = startTime.format('YYYY-MM-DD HH:mm:ss');
    const formattedEndTime = endTime.format('YYYY-MM-DD HH:mm:ss');

    // // Fetching Data From Senquick DB
    const outboxCount = await getCountryWiseCountOfOutbox({formattedStartTime, formattedEndTime, vlanId: MuscatAirportVlanId, countryCodesJson: JSON.stringify(countryCodesJson) });
    const unsentCount = await getCountryWiseCountOfUnsent({formattedStartTime, formattedEndTime, vlanId: MuscatAirportVlanId, countryCodesJson: JSON.stringify(countryCodesJson) });

    // const rawReportJson = [
    //   {
    //       "Country_Name": "Slovak Republic (+421)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Bulgaria (+359)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Senegal (+221)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Papua New Guinea (+675)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Hungary (+36)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Gambia (+220)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Yemen (North) (+969)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Laos (+856)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Virgin Islands - British (+1284)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Argentina (+54)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Bhutan (+975)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Palau (+680)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Cambodia (+855)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Mozambique (+258)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Nigeria (+234)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Libya (+218)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Turks & Caicos Islands (+1649)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Djibouti (+253)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Paraguay (+595)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Korea South (+82)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Luxembourg (+352)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Angola (+244)",
    //       "Total_SMS_Sent": 1,
    //       "Total_SMS_Received": 1,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Ethiopia (+251)",
    //       "Total_SMS_Sent": 2,
    //       "Total_SMS_Received": 2,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Palestine(+970)",
    //       "Total_SMS_Sent": 2,
    //       "Total_SMS_Received": 2,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Cameroon (+237)",
    //       "Total_SMS_Sent": 2,
    //       "Total_SMS_Received": 2,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "New Caledonia (+687)",
    //       "Total_SMS_Sent": 2,
    //       "Total_SMS_Received": 2,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "French Guiana (+594)",
    //       "Total_SMS_Sent": 2,
    //       "Total_SMS_Received": 2,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Colombia (+57)",
    //       "Total_SMS_Sent": 2,
    //       "Total_SMS_Received": 2,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Ghana (+233)",
    //       "Total_SMS_Sent": 2,
    //       "Total_SMS_Received": 2,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Brunei (+673)",
    //       "Total_SMS_Sent": 2,
    //       "Total_SMS_Received": 2,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Hong Kong (+852)",
    //       "Total_SMS_Sent": 2,
    //       "Total_SMS_Received": 2,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Estonia (+372)",
    //       "Total_SMS_Sent": 3,
    //       "Total_SMS_Received": 3,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Vietnam (+84)",
    //       "Total_SMS_Sent": 3,
    //       "Total_SMS_Received": 3,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Uganda (+256)",
    //       "Total_SMS_Sent": 4,
    //       "Total_SMS_Received": 3,
    //       "Total_Percentage_(%)": 75
    //   },
    //   {
    //       "Country_Name": "Cyprus South (+357)",
    //       "Total_SMS_Sent": 3,
    //       "Total_SMS_Received": 3,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Ireland (+353)",
    //       "Total_SMS_Sent": 4,
    //       "Total_SMS_Received": 4,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Puerto Rico (+1787)",
    //       "Total_SMS_Sent": 4,
    //       "Total_SMS_Received": 4,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Reunion (+262)",
    //       "Total_SMS_Sent": 4,
    //       "Total_SMS_Received": 4,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Peru (+51)",
    //       "Total_SMS_Sent": 4,
    //       "Total_SMS_Received": 4,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Sweden (+46)",
    //       "Total_SMS_Sent": 4,
    //       "Total_SMS_Received": 4,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Georgia (+7880)",
    //       "Total_SMS_Sent": 5,
    //       "Total_SMS_Received": 5,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Lithuania (+370)",
    //       "Total_SMS_Sent": 5,
    //       "Total_SMS_Received": 5,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Singapore (+65)",
    //       "Total_SMS_Sent": 7,
    //       "Total_SMS_Received": 6,
    //       "Total_Percentage_(%)": 85.71
    //   },
    //   {
    //       "Country_Name": "Tunisia (+216)",
    //       "Total_SMS_Sent": 6,
    //       "Total_SMS_Received": 6,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Syria (+963)",
    //       "Total_SMS_Sent": 7,
    //       "Total_SMS_Received": 7,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Finland (+358)",
    //       "Total_SMS_Sent": 7,
    //       "Total_SMS_Received": 7,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Taiwan (+886)",
    //       "Total_SMS_Sent": 7,
    //       "Total_SMS_Received": 7,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Croatia (+385)",
    //       "Total_SMS_Sent": 8,
    //       "Total_SMS_Received": 8,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Romania (+40)",
    //       "Total_SMS_Sent": 8,
    //       "Total_SMS_Received": 8,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Japan (+81)",
    //       "Total_SMS_Sent": 9,
    //       "Total_SMS_Received": 9,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Denmark (+45)",
    //       "Total_SMS_Sent": 10,
    //       "Total_SMS_Received": 9,
    //       "Total_Percentage_(%)": 90
    //   },
    //   {
    //       "Country_Name": "Rwanda (+250)",
    //       "Total_SMS_Sent": 11,
    //       "Total_SMS_Received": 10,
    //       "Total_Percentage_(%)": 90.91
    //   },
    //   {
    //       "Country_Name": "New Zealand (+64)",
    //       "Total_SMS_Sent": 10,
    //       "Total_SMS_Received": 10,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Nepal (+977)",
    //       "Total_SMS_Sent": 10,
    //       "Total_SMS_Received": 10,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Serbia (+381)",
    //       "Total_SMS_Sent": 11,
    //       "Total_SMS_Received": 11,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Portugal (+351)",
    //       "Total_SMS_Sent": 12,
    //       "Total_SMS_Received": 12,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Ukraine (+380)",
    //       "Total_SMS_Sent": 13,
    //       "Total_SMS_Received": 13,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Yemen (South) (+967)",
    //       "Total_SMS_Sent": 14,
    //       "Total_SMS_Received": 14,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Brazil (+55)",
    //       "Total_SMS_Sent": 14,
    //       "Total_SMS_Received": 14,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Morocco (+212)",
    //       "Total_SMS_Sent": 15,
    //       "Total_SMS_Received": 14,
    //       "Total_Percentage_(%)": 93.33
    //   },
    //   {
    //       "Country_Name": "Kenya (+254)",
    //       "Total_SMS_Sent": 16,
    //       "Total_SMS_Received": 16,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Czech Republic (+42)",
    //       "Total_SMS_Sent": 20,
    //       "Total_SMS_Received": 20,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Belgium (+32)",
    //       "Total_SMS_Sent": 20,
    //       "Total_SMS_Received": 20,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Netherlands (+31)",
    //       "Total_SMS_Sent": 23,
    //       "Total_SMS_Received": 23,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Jordan (+962)",
    //       "Total_SMS_Sent": 24,
    //       "Total_SMS_Received": 24,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Norway (+47)",
    //       "Total_SMS_Sent": 25,
    //       "Total_SMS_Received": 25,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Austria (+43)",
    //       "Total_SMS_Sent": 25,
    //       "Total_SMS_Received": 25,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Myanmar (+95)",
    //       "Total_SMS_Sent": 28,
    //       "Total_SMS_Received": 27,
    //       "Total_Percentage_(%)": 96.43
    //   },
    //   {
    //       "Country_Name": "Lebanon (+961)",
    //       "Total_SMS_Sent": 29,
    //       "Total_SMS_Received": 28,
    //       "Total_Percentage_(%)": 96.55
    //   },
    //   {
    //       "Country_Name": "Liechtenstein (+417)",
    //       "Total_SMS_Sent": 30,
    //       "Total_SMS_Received": 30,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Spain (+34)",
    //       "Total_SMS_Sent": 31,
    //       "Total_SMS_Received": 31,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Algeria (+213)",
    //       "Total_SMS_Sent": 36,
    //       "Total_SMS_Received": 35,
    //       "Total_Percentage_(%)": 97.22
    //   },
    //   {
    //       "Country_Name": "Bangladesh (+880)",
    //       "Total_SMS_Sent": 39,
    //       "Total_SMS_Received": 37,
    //       "Total_Percentage_(%)": 94.87
    //   },
    //   {
    //       "Country_Name": "Switzerland (+41)",
    //       "Total_SMS_Sent": 37,
    //       "Total_SMS_Received": 37,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Poland (+48)",
    //       "Total_SMS_Sent": 40,
    //       "Total_SMS_Received": 40,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Iraq (+964)",
    //       "Total_SMS_Sent": 61,
    //       "Total_SMS_Received": 60,
    //       "Total_Percentage_(%)": 98.36
    //   },
    //   {
    //       "Country_Name": "Sri Lanka (+94)",
    //       "Total_SMS_Sent": 63,
    //       "Total_SMS_Received": 63,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Malaysia (+60)",
    //       "Total_SMS_Sent": 75,
    //       "Total_SMS_Received": 72,
    //       "Total_Percentage_(%)": 96
    //   },
    //   {
    //       "Country_Name": "Sudan (+249)",
    //       "Total_SMS_Sent": 75,
    //       "Total_SMS_Received": 74,
    //       "Total_Percentage_(%)": 98.67
    //   },
    //   {
    //       "Country_Name": "Italy (+39)",
    //       "Total_SMS_Sent": 81,
    //       "Total_SMS_Received": 81,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Turkey (+90)",
    //       "Total_SMS_Sent": 86,
    //       "Total_SMS_Received": 84,
    //       "Total_Percentage_(%)": 97.67
    //   },
    //   {
    //       "Country_Name": "Australia (+61)",
    //       "Total_SMS_Sent": 85,
    //       "Total_SMS_Received": 85,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "China (+86)",
    //       "Total_SMS_Sent": 93,
    //       "Total_SMS_Received": 89,
    //       "Total_Percentage_(%)": 95.7
    //   },
    //   {
    //       "Country_Name": "Iran (+98)",
    //       "Total_SMS_Sent": 102,
    //       "Total_SMS_Received": 102,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Germany (+49)",
    //       "Total_SMS_Sent": 104,
    //       "Total_SMS_Received": 103,
    //       "Total_Percentage_(%)": 99.04
    //   },
    //   {
    //       "Country_Name": "Canada (+1)",
    //       "Total_SMS_Sent": 110,
    //       "Total_SMS_Received": 110,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "US (+1)",
    //       "Total_SMS_Sent": 110,
    //       "Total_SMS_Received": 110,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Thailand (+66)",
    //       "Total_SMS_Sent": 137,
    //       "Total_SMS_Received": 136,
    //       "Total_Percentage_(%)": 99.27
    //   },
    //   {
    //       "Country_Name": "Kuwait (+965)",
    //       "Total_SMS_Sent": 169,
    //       "Total_SMS_Received": 169,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Pakistan(+92)",
    //       "Total_SMS_Sent": 205,
    //       "Total_SMS_Received": 204,
    //       "Total_Percentage_(%)": 99.51
    //   },
    //   {
    //       "Country_Name": "Egypt (+20)",
    //       "Total_SMS_Sent": 211,
    //       "Total_SMS_Received": 205,
    //       "Total_Percentage_(%)": 97.16
    //   },
    //   {
    //       "Country_Name": "Indonesia (+62)",
    //       "Total_SMS_Sent": 210,
    //       "Total_SMS_Received": 206,
    //       "Total_Percentage_(%)": 98.1
    //   },
    //   {
    //       "Country_Name": "Bahrain (+973)",
    //       "Total_SMS_Sent": 248,
    //       "Total_SMS_Received": 248,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Tajikstan (+7)",
    //       "Total_SMS_Sent": 269,
    //       "Total_SMS_Received": 269,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Uzbekistan (+7)",
    //       "Total_SMS_Sent": 269,
    //       "Total_SMS_Received": 269,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Turkmenistan(+7) (+7)",
    //       "Total_SMS_Sent": 269,
    //       "Total_SMS_Received": 269,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Russia (+7)",
    //       "Total_SMS_Sent": 269,
    //       "Total_SMS_Received": 269,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Kazakhstan (+7)",
    //       "Total_SMS_Sent": 269,
    //       "Total_SMS_Received": 269,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "Qatar (+974)",
    //       "Total_SMS_Sent": 291,
    //       "Total_SMS_Received": 291,
    //       "Total_Percentage_(%)": 100
    //   },
    //   {
    //       "Country_Name": "UK (+44)",
    //       "Total_SMS_Sent": 295,
    //       "Total_SMS_Received": 294,
    //       "Total_Percentage_(%)": 99.66
    //   },
    //   {
    //       "Country_Name": "France (+33)",
    //       "Total_SMS_Sent": 319,
    //       "Total_SMS_Received": 315,
    //       "Total_Percentage_(%)": 98.75
    //   },
    //   {
    //       "Country_Name": "Philippines (+63)",
    //       "Total_SMS_Sent": 344,
    //       "Total_SMS_Received": 342,
    //       "Total_Percentage_(%)": 99.42
    //   },
    //   {
    //       "Country_Name": "Saudi Arabia (+966)",
    //       "Total_SMS_Sent": 1218,
    //       "Total_SMS_Received": 1197,
    //       "Total_Percentage_(%)": 98.28
    //   },
    //   {
    //       "Country_Name": "UAE (+971)",
    //       "Total_SMS_Sent": 1423,
    //       "Total_SMS_Received": 1400,
    //       "Total_Percentage_(%)": 98.38
    //   },
    //   {
    //       "Country_Name": "India (+91)",
    //       "Total_SMS_Sent": 2209,
    //       "Total_SMS_Received": 2185,
    //       "Total_Percentage_(%)": 98.91
    //   },
    //   {
    //       "Country_Name": "Oman (+968)",
    //       "Total_SMS_Sent": 12985,
    //       "Total_SMS_Received": 12899,
    //       "Total_Percentage_(%)": 99.34
    //   }
    // ];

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
   const rawHtml = generateEmailTables(rawReportJson);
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