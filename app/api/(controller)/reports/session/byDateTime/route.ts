// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/app/db/prisma/mysql/connect";
import prisma from "@/prisma/client";
import { cookies } from "next/headers";
import moment from "moment";
let converter = require("json-2-csv");
import { Parser } from "@json2csv/plainjs";
import {
  number as numberFormatter,
  string as stringFormatter,
  stringQuoteOnlyIfNecessary as stringQuoteOnlyIfNecessaryFormatter,
  stringExcel as stringExcelFormatter,
  symbol as symbolFormatter,
  object as objectFormatter,
} from "@json2csv/formatters";
const fs = require("fs");
const path = require("path");
import instance from "@/util/axiosInstance";
import { object } from "zod";
import { sendMail } from "../../../core/services/mailService";
// import { Vlans } from "../../components/common/vlans";

// headers: {
//             Authorization: tokenValue,
//             "Content-Type": "application/json;charset=utf-8",
//           }

export async function POST(
  request: NextRequest,
  // { param1 }: { param1: { id: string } },
  response: NextResponse
) {
  let sessionStartDateTimeStart = request.nextUrl.searchParams.get(
    "sessionStartDateTimeStart"
  );

  let sessionStartDateTimeEnd = request.nextUrl.searchParams.get(
    "sessionStartDateTimeEnd"
  );
  let sessionStopDateTimeStart = request.nextUrl.searchParams.get(
    "sessionStopDateTimeStart"
  );

  let sessionStopDateTimeEnd = request.nextUrl.searchParams.get(
    "sessionStopDateTimeEnd"
  );

  let sessionStartDateTimeLocalStart = request.nextUrl.searchParams.get(
    "sessionStartDateTimeLocalStart"
  );

  let sessionStartDateTimeLocalEnd = request.nextUrl.searchParams.get(
    "sessionStartDateTimeLocalEnd"
  );

  let params;
  let paramsStop;
  let paramsLocal;

  // params = {
  //   // sessionStartDateTimeStart: "2023-11-20 17:00",
  //   // sessionStartDateTimeEnd: "2023-11-20 18:00",
  //   sessionStartDateTimeStart,
  //   sessionStartDateTimeEnd,
  //   limit: 10000,
  // };

  // // ####### params with sessionStopDateTimeStart  where we get all the stop sessions as well ###############
  // paramsStop = {
  //   // sessionStartDateTimeStart: "2023-11-20 17:00",
  //   // sessionStartDateTimeEnd: "2023-11-20 18:00",
  //   sessionStopDateTimeStart,
  //   sessionStopDateTimeEnd,
  //   limit: 10000,
  // };
  // lets check first if we have auth id in the request as we dont want hackers to send infinit request and crash our app. below id should be in the Post Request as json.

  //   {
  //     "id": "orX/iSe0ynElHgHcWBMbi0tgEjvokIMb"
  // }

  // lets see if we have JSON input in body as above or its just an empty POST request.... will trycatch as it throughs error if no json data.
  let requestData;
  try {
    requestData = await request.json();
  } catch (error) {
    // Handle the error if request.json() is not valid JSON
    return NextResponse.json(
      {
        message: "Invalid request!",
      },
      { status: 403 }
    );
  }

  // Check if 'id' is present in the request and if it matches the environment variable
  if (
    !requestData ||
    !requestData.id ||
    requestData.id !== process.env.API_REPORT_AUTH_STRING
  ) {
    return NextResponse.json(
      {
        message: "Auth String Not Found!",
      },
      { status: 403 }
    );
  }

  // console.log(id);
  // let params;
  // let paramsStop;
  let csvExported;
  let modifiedForCSV = [];
  let modifiedForDB = [];
  let status = null;
  let vlanName = null;
  let mobileNo = null;
  let localIdOriginal = null;
  let sessionUpdatedDatetimeCopy = null;
  let newLine = "\n";

  // CSV converter options
  let requiredFields = {
    // below string formatter will remove all the "" from the fields, Omantel does not require these quotes and formatter did it.
    // https://www.npmjs.com/package/@json2csv/formatters    --- more on formatters can be found here.. we can play around the key and values.
    formatters: {
      string: stringFormatter({ quote: "" }),
      // below tried to keep EOL as Omantel requested but didnt work, so used newLine variable with "\n"
      // string: stringQuoteOnlyIfNecessaryFormatter({ eol: "\n" }),
    },
    fields: [
      {
        label: "MSISDN",
        value: "localId",
      },
      {
        label: "USERNAME",
        value: "localIdOriginal",
      },
      {
        label: "MAC",
        value: "macAddress",
      },
      {
        label: "SOURCEIP",
        value: "ipAddress",
      },
      {
        label: "STARTTIME",
        value: "sessionUpdatedDatetime.timestamp",
      },
      {
        label: "ENDTIME",
        value: "sessionStopDatetime.timestamp",
      },
      {
        label: "STATUS",
        value: "status",
      },
      {
        label: "VLANID",
        value: "vlan",
      },
      {
        label: "VLANNAME",
        value: "vlanName",
      },
    ],
  };
  const opts = {
    fields: [
      "localId",
      "vlan",
      "macAddress",
      "device",
      "sessionUpdatedDatetime.timestamp",
      "sessionStartDatetimeLocal",
      "sessionStopDatetime",
    ],
  };

  let options: {
    expandArrayObjects: true;
    excludeKeys: ["siteToken", "source"];
  };

  let currentDate = new Date();
  let fileNameDateandTime =
    currentDate.getDate() +
    "-" +
    parseInt(currentDate.getMonth() + 1) +
    "-" +
    currentDate.getFullYear() +
    " " +
    currentDate.getMinutes() +
    ":" +
    currentDate.getSeconds();

  // ********************* Need to fetch data for every hour ***********************************************************************
  // Session Start date and time ... start time we need to fetch data
  // THE ISSUE IS UTC FORMAT IS ACCEPTED BY API, SO WE HAVE TO SAY 5 HOURS EARLIER DATA TILL 4 HOURS AS ITS 4 HOURS DIFFERENCE,
  // BUT DATA WILL BE LATEST IF YOU SEE THE UPDATEDTIMESTAMP

  let date = moment.utc().format("YYYY-MM-DD HH:mm");
  // let fileNameWithDate =
  //   `${moment.utc().format("YYYY-MM-DD HH:mm")}` + "session.csv";

  let stillUtc = moment.utc(date).toDate();

  let fileNameWithDateAndExtensionLOG = moment(stillUtc)
    .local()
    // MMM will give us Nov .. we need to change it into NOV
    .format("YYYY_MMM_DD_HH_mm")
    //change Nov into NOV ... awesome!!!
    .replace(
      moment(stillUtc).format("MMM"),
      moment(stillUtc).format("MMM").toUpperCase()
    );

  // below is required naming convention for Omantel
  let finalFileNameWithDate = `SESSION2_${fileNameWithDateAndExtensionLOG}.LOG`;

  // API ASP needs utc time, and we are 4 hours ahead of time, if we need current logs which are generated an hour ago, we need to subtract 4 hours and end date should be 5 hours as below.
  // let sessionStartDateTimeEnd = moment(stillUtc)
  //   .local()
  //   .subtract(4, "hours")
  //   .format("YYYY-MM-DD HH:mm");
  // let sessionStartDateTimeStart = moment(stillUtc)
  //   .local()
  //   .subtract(5, "hours")
  //   .format("YYYY-MM-DD HH:mm");

  // ################# 15 Minutes of data is required and not 1 hour ####################
  // let sessionStartDateTimeStart = moment(stillUtc)
  //   .local()
  //   .subtract(5, "hours")
  //   .format("YYYY-MM-DD HH:mm");

  // let sessionStartDateTimeEnd = moment(stillUtc)
  //   .local()
  //   .subtract(4, "hours")
  //   .subtract(45, "minutes") // Subtracting an additional 45 minutes
  //   .format("YYYY-MM-DD HH:mm");

  // #### Testing this time now ----- I think this is perfect time to get last 15 minutes of data #####
  // let sessionStartDateTimeStart = moment(stillUtc)
  //   .local()
  //   .subtract(4, "hours")
  //   .subtract(15, "minutes") // Subtracting 4 hours and 15 minutes
  //   .format("YYYY-MM-DD HH:mm");

  // let sessionStartDateTimeEnd = moment(stillUtc)
  //   .local()
  //   .subtract(4, "hours") // Subtracting 4 hours
  //   .format("YYYY-MM-DD HH:mm");

  // // ##################################### SESSION sessionStopDateTimeStart and sessionStopDateTimeStop #####
  // let sessionStopDateTimeStart = moment(stillUtc)
  //   .local()
  //   .subtract(4, "hours")
  //   .subtract(15, "minutes") // Subtracting 4 hours and 15 minutes
  //   .format("YYYY-MM-DD HH:mm");

  // let sessionStopDateTimeEnd = moment(stillUtc)
  //   .local()
  //   .subtract(4, "hours") // Subtracting 4 hours
  //   .format("YYYY-MM-DD HH:mm");

  // ***************** LOCAL ISO TIME OTHERWISE WINDOWS THROGH ERROR ON FILE SAVE *****************
  var tzoffset = new Date().getTimezoneOffset() * 60000; //offset in milliseconds
  // sometimes saving file throws error of file and folder not found, below format solves that.
  var localISOTime =
    new Date(Date.now() - tzoffset)
      .toISOString()
      .slice(0, -1)
      .replace(/[\/\\:]/g, "_") + ".csv";

  // let filename = stillUtc.toISOString().replace(/[\/\\:]/g, "_") + ".csv";

  // logs file path - development and production
  const localDirNameWindows = path.join(__dirname, finalFileNameWithDate);
  const productionDirNameLinux = path.join(
    "/data/applogs",
    finalFileNameWithDate
  );
  // console.log(localDirNameWindows);
  const targetDirectory =
    process.env.NODE_ENV === "production"
      ? productionDirNameLinux
      : localDirNameWindows;

  // ####### params with sessionStartDateTimeStart ###############
  params = {
    // sessionStartDateTimeStart: "2023-11-20 17:00",
    // sessionStartDateTimeEnd: "2023-11-20 18:00",
    sessionStartDateTimeStart,
    sessionStartDateTimeEnd,
    limit: 10000,
  };

  // ####### params with sessionStopDateTimeStart  where we get all the stop sessions as well ###############
  paramsStop = {
    // sessionStartDateTimeStart: "2023-11-20 17:00",
    // sessionStartDateTimeEnd: "2023-11-20 18:00",
    sessionStopDateTimeStart,
    sessionStopDateTimeEnd,
    limit: 10000,
  };

  paramsLocal = {
    // sessionStartDateTimeStart: "2023-11-20 17:00",
    // sessionStartDateTimeEnd: "2023-11-20 18:00",
    sessionStartDateTimeLocalStart,
    sessionStartDateTimeLocalEnd,
    limit: 10000,
  };

  console.log(params, paramsStop);

  let tokenValue: string | undefined;
  let sessionData = [];
  const cookieStore = cookies();
  // const getCookie = getCookies("access_token");
  const APIToken = cookieStore.get("access_token");
  //   const nextAuthTokenFull = await cookieStore.get('next-auth.session-token')
  try {
    tokenValue = await APIToken?.value;
    // console.log(`${tokenValue} API TOKEN from useSession hook PAGE`);
    // console.log(`NExt Auth Token ${tokenValue}`)

    if (!tokenValue) {
      const fetchToken = await instance
        .post(
          `${process.env.API_URL}/auth/token?orgId=${process.env.ASP_API_ORGID}&userId=${process.env.ASP_API_USERNAME}&password=${process.env.ASP_API_PASSWORD}`
        )
        .then((res) => {
          const { token, expires_in } = res.data;
          tokenValue = token;
          // return response.json(token);
        });
    }

    // ########## Fetch sessionStartDateTimeStart, sessionStartDateTimeEnd, from the API and merge it into sessionData array  ######################################
    await instance
      .get(
        `${process.env.API_URL}/sites/${process.env.SITE_TOKEN_OMANTEL}/sessions`,
        {
          params: params,
          headers: {
            Authorization: tokenValue,
            "Content-Type": "application/json;charset=utf-8",
          },
        }
      )
      .then((res) => {
        // sessionData = res.data.data.session;
        res.data.data.session.map((record) => {
          sessionData.push(record);
        });
      });

    // ####### Fetch sessionStopDateTimeStart, sessionStopDateTimeEnd, from the API and merge it into sessionData array  ######################################
    await instance
      .get(
        `${process.env.API_URL}/sites/${process.env.SITE_TOKEN_OMANTEL}/sessions`,
        {
          params: paramsStop,
          headers: {
            Authorization: tokenValue,
            "Content-Type": "application/json;charset=utf-8",
          },
        }
      )
      .then((res) => {
        // sessionData = res.data.data.session;
        res.data.data.session.map((record) => {
          sessionData.push(record);
        });
      });

    // console.log(res.data);

    // ############################# LETS MODIFY EACH SESSION BEFORE CONVERT THEM INTO CSV ########################
    // Use map to create a new array of modified objects

    // Modify values for selected keys using map
    const keysToModify = [
      "localId",
      "sessionUpdatedDatetime",
      "sessionStopDatetime",
      "vlan",
    ]; // Specify keys to be modified
    // add status into each result to show start and stop on sessionStopDatetime ..

    // ###################### FETCH VLANS FROM DATABASE ################################
    // Connect to DB to fetch the Vlans Tabls to compare the vlanId and fetch vlanName from the DB for the specific vlan for the csvFile for Omantel.
    await connectToDB();

    const Vlans = await prisma.vlan.findMany();

    // console.log(Vlans);

    const modifiedObjectsArray = await sessionData.map((originalObject) => {
      // console.log(originalObject);
      const modifiedObject = Object.fromEntries(
        Object.entries(originalObject).map(([key, value]) => {
          if (keysToModify.includes(key)) {
            if (key === "localId") {
              // first we need localIdOriginal for USERNAME which requires full localId with or without phone and zone.
              // lets convert localIdOriginal into base64 to avoid spaces in the username as Omantel software does not like it.
              // localIdOriginal = btoa(value);
              localIdOriginal = value;
              // Modify values as needed
              // conditions 96893369201_266145 1 or 266145 1

              const modifiedValue = value.split(" ")[0];
              if (value.includes("_")) {
                const splitedValue = value.split("_")[0];
                return [key, splitedValue];
              } else {
                // Return the modified key-value pair as an array
                return [key, modifiedValue];
              }
            }

            // we need to fetch vlan name for the vlanname value for csv file, vlan list is available with us.
            if (key === "vlan") {
              // console.log(Vlans);
              Vlans.map((vlan) => {
                // console.log(`${vlan.key} ---- ${value}`);
                if (parseInt(value) === parseInt(vlan.vlan)) {
                  // console.log(value, vlan.value);
                  return (vlanName = vlan.vlanName);
                }
              });
              return [key, value];
              // const modifiedValue = value.split(" ")[0];
              // if (value.includes("_")) {
              //   const splitedValue = value.split("_")[0];
              //   return [key, splitedValue];
              // } else {
              //   // Return the modified key-value pair as an array
              //   return [key, modifiedValue];
              // }
            }

            if (key === "sessionUpdatedDatetime") {
              const modifiedValue = {
                timestamp: moment
                  .unix(value.timestamp)
                  // DD-MM-YYYY HH24:MI:SS
                  .format("DD-MM-YY HH:mm:ss"),
                // .format("DD-MM-YYYY h:mm:ss a"),
                timezone: "UTC",
              };

              sessionUpdatedDatetimeCopy = modifiedValue;

              return [key, modifiedValue];
            }
            if (key === "sessionStopDatetime") {
              if (!value.timestamp) {
                status = "Start";
                // if sessionStopDatetime is empty we need to use sessionUpdateDatetime instead.we copied the sessionupdate to variable and will used it as below.
                const modifiedValue = sessionUpdatedDatetimeCopy;
                return [key, modifiedValue];
              } else {
                const modifiedValue = {
                  timestamp: moment
                    .unix(value.timestamp)
                    .format("DD-MM-YY HH:mm:ss"),
                  timezone: "UTC",
                  // status: "stop",
                };
                status = "Stop";
                return [key, modifiedValue];
              }
            }
          } else {
            return [key, value];
          }
        })
      );
      let modifiedObjectWithStatus = {
        ...modifiedObject,
        status,
        vlanName,
        localIdOriginal,
      };
      return modifiedForCSV.push(modifiedObjectWithStatus);
    });

    // ################################## CREATE CSV FILE FROM ABOVE MODIFIED AND REQUIRED FIELDS ####################

    // Lets parse the vaules to remove the double Quotes from the result
    const modifiedforCSVParsed = await JSON.parse(
      JSON.stringify(modifiedForCSV)
    );
    // console.log(modifiedForCSV);
    const parser = await new Parser(requiredFields);
    const csv = await parser.parse(modifiedForCSV);
    // newLine below will keep the EOL in linux ... as Omantel raised the issue of missing EOL
    csvExported = (await csv) + newLine;

    await fs.writeFileSync(targetDirectory, csvExported, "utf-8", (err) => {
      if (err) console.log(err);
      else console.log("Data saved");
    });
    // console.log(csvOutput);
    // const JSONasPOJO = JSON.parse(res.data.data);
    // const CSVString = JSONasPOJO.rows.join("\n");

    // console.log(CSVString);

    // ###################### ADD DATA TO THE DATABASE ################################

    const keysToModifyForDB = [
      "duration",
      "sessionUpdatedDatetime",
      "sessionStartDatetime",
      "sessionStartDatetimeLocal",
      "sessionStopDatetime",
      "localId",
      "vlan",
    ]; // Specify keys to be modified

    const dbAdd = await sessionData.map((originalObject) => {
      const modifiedObjectDB = Object.fromEntries(
        Object.entries(originalObject).map(([key, value]) => {
          if (keysToModifyForDB.includes(key)) {
            if (key === "sessionUpdatedDatetime") {
              const modifiedValue = value.timestamp;
              return [key, modifiedValue];
            }
            if (key === "sessionStartDatetime") {
              const modifiedValue = value.timestamp;
              return [key, modifiedValue];
            }
            if (key === "sessionStartDatetimeLocal") {
              const modifiedValue = value.date;
              return [key, modifiedValue];
            }

            if (key === "sessionStopDatetime") {
              if (!value.timestamp) {
                const modifiedValue = null;
                return [key, modifiedValue];
              } else {
                const modifiedValue = value.timestamp;
                return [key, modifiedValue];
              }
            }
            if (key === "duration") {
              if (!value | (value === "")) {
                const modifiedValue = null;
                return [key, modifiedValue];
              } else {
                const modifiedValue = value;
                return [key, modifiedValue];
              }
            }
            // Lets separate phone number from localID and add it into the DB for easy search
            if (key === "localId") {
              const modifiedValue = value.split(" ")[0];
              if (value.includes("_")) {
                const splitedValue = value.split("_")[0];
                mobileNo = splitedValue;
                return [key, value];
              } else {
                mobileNo = modifiedValue;
                return [key, value];
              }
            }
            //lets add vlanName into DB as well for better fetch experience
            if (key === "vlan") {
              Vlans.map((vlan) => {
                if (parseInt(value) === parseInt(vlan.key)) {
                  return (vlanName = vlan.value);
                }
              });
              return [key, value];
            }
          } else {
            return [key, value];
          }
        })
      );

      let modifiedObjectWithMobileNo = {
        ...modifiedObjectDB,
        mobileNo,
        vlanName,
      };

      return modifiedForDB.push(modifiedObjectWithMobileNo);
    });

    // ###################### ADD DATA TO THE DATABASE ################################

    // console.log(modifiedForDB);
    const prismaSession = await prisma.session.createMany({
      data: modifiedForDB,
    });

    // ********************** SEND EMAIL ON SUCCESS ***************************
    // await sendMail(
    //   "TEST",
    //   "malikgen2010@gmail.com",
    //   `All is well, CSV is created and data saved in DB.
    //   `
    // );

    return NextResponse.json(
      {
        message: "Csv file was Successfully Created",
        // csvExported,
        // modifiedForCSV,
        // sessionData,
        // tokenValue,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);
    // ##################### SEND EMAIL ON FAIL ##############################
    await sendMail(
      "Log File Creation FAILED!!!",
      "malikgen2010@gmail.com",
      `Something went wrong with csv and db push .....
       
      ${error}
      
      `
    );
    return NextResponse.json({
      message: "something went wrong",
      ...error,
    });
  } finally {
    await prisma.$disconnect();
  }
}
