// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import { connectMysql } from "@/app/db/prisma/mysql";
import prisma from "@/prisma/client";
import moment from "moment";
import { sendMail, sendMailWithAttachment } from "@/app/core/services/mailService";
const jsoncsv = require('json-csv');
const countryCodesJson = require('@/app/core/json/countryCodes.json');
const puppeteer = require('puppeteer');
const fs = require('fs');

import { getCountryWiseCountOfOutbox, getCountryWiseCountOfUnsent, getSMSSummaryOutbox, getSMSSummaryUnsent } from "@/app/api/sendQuick/methods";
import { StopError } from "@/app/core/utils/utils";
import { SMSReportGenerate } from "./ReportModule/ReportGenerator";

// To Generate SMS Summary and Country wise report for 24 hours each
export async function POST(
  request: NextRequest,
  response: NextResponse
) {

        console.log('SMS Report request generated.');

        let requestData = await request.json();

        let browser;

        let startDateTime = requestData.startDateTime;
        let endDateTime = requestData.endDateTime;

        // Adjusting hours 4 as sendquick db time is 4 hours ahead
        // let startTime = moment().subtract(1, 'day').startOf('day').add(4, 'hours');
        // Removed Adjustment of 4 hrs cause seems like sendquick db time is same as oman time
        let startTime = moment().subtract(1, 'day').startOf('day');
        let endTime = moment(startTime).add(24, 'hours');

        if ( startDateTime && endDateTime) {
            startTime = moment(startDateTime, 'YYYY-MM-DD HH:mm:ss').add(4, 'hours');
            endTime = moment(endDateTime, 'YYYY-MM-DD HH:mm:ss').add(4, 'hours');        
        }

        const fileNameDate = startTime.format('MMMM_DD_YYYY');
        let fileName = `SMS_DAILY_REPORT_${fileNameDate}_@.pdf`;

        const SMS_REPORT_DIR = process.env.SMS_REPORT_DIR;
        if (!SMS_REPORT_DIR) throw new StopError("SMS_REPORT_DIR env variable is not set!");

        let pdfPath = SMS_REPORT_DIR;

        try {


            if ((!requestData.vlanId || requestData.vlanId == null || requestData.vlanId <= 0 || requestData.vlanId == "") && ( !requestData.vlans || requestData.vlans.length == 0)) {
                throw Error("VlanId Required");
            }
            if (!requestData.toEmail || requestData.toEmail == null || requestData.toEmail == "") {
                throw Error("To Email is Required");
            }

            let vlans = [];
            if (requestData.vlanId && requestData.vlanId > 0) {
                vlans.push(requestData.vlanId);
            } else if (requestData.vlans && requestData.vlans.length > 0) {
                vlans = requestData.vlans;
            } else {
                throw new StopError("No Vlans Given");
            }

            //adding vlans in filename
            fileName = fileName.replace("@", vlans.join(","));
            pdfPath = pdfPath+fileName;

            console.log('Generating SMS Report', {vlans, startTime, endTime});
            const htmlContent = await SMSReportGenerate({
                vlans,
                startTime,
                endTime
            });
            
            browser = await puppeteer.launch({
                // headless: false,
                // slowMo: 100,anabled for Debug
                args: ['--no-sandbox', '--disable-setuid-sandbox'], 
                timeout: 120000 // Increase launch timeout
            });
            const page = await browser.newPage();
        
            await page.goto('data:text/html,' + encodeURIComponent(htmlContent), { waitUntil: 'networkidle0', timeout: 60000 });

            console.log('Generating PDF... '+fileName);
            await page.pdf({ path: pdfPath, format: 'A4', timeout: 60000 });
            console.log('PDF created successfully');
    
            const reportDate = startTime.format('MMMM DD, YYYY');

            // Step 2: Send PDF as an email attachment
            const mailOptions = {
                to: requestData.toEmail,
                cc: requestData.ccEmails || "",
                subject: requestData.subject || `Daily SMS Report ${reportDate}`,
                text: `Please find the attached report for ${reportDate}.`,
                attachments: [
                    {
                        filename: fileName,
                        path: pdfPath
                    }
                ]
            };
    
            console.log('Sending email...');
            await sendMailWithAttachment(mailOptions);
            console.log('Email sent successfully');
    
            return new NextResponse(
                htmlContent,
                { status: 201, headers: { 'content-type': 'text/html' } }
            );
    
        } catch (error) {
            console.error('Error occurred:', error);
    
            // ##################### SEND EMAIL ON FAIL ##############################
            let maillist = [
                "salman@simpra.om",
                "rajesh@simpra.om",
                "athira@simpra.om",
                "manu@simpra.om"
            ];
        
            await sendMail(
                "FAILED: SMS 24hr Daily Report",
                maillist,
                `Eror ${error}`
            );
    
            return NextResponse.json({
                message: "something went wrong",
                ...error,
            });
    
        } finally {
            if (browser) {
                console.log('Closing browser...');
                await browser.close();
            }
    
        //     console.log('Deleting PDF...');
        //     fs.unlink(pdfPath, (err) => {
        //         if (err) {
        //             console.error('Error deleting PDF:', err);
        //             return;
        //         }
        //         console.log('PDF deleted successfully');
        //     });
        }
    }
