// @ts-nocheck
import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/app/db/prisma/mysql/connect";
import prisma from "@/prisma/client";
import instance from "@/util/axiosInstance";
import { sendMail } from "../../../core/services/mailService";
const moment = require("moment");

export async function GET(request: NextRequest, response: NextResponse) {
  // ######### FETCH PARAMS FROM THE REQUEST #######################
  let passport_number =
    request.nextUrl.searchParams.get("passport_number") || "";
  let nationality = request.nextUrl.searchParams.get("nationality") || null;
  let english_name = request.nextUrl.searchParams.get("english_name") || null;
  let sex = request.nextUrl.searchParams.get("sex") || null;
  let date_of_birth = request.nextUrl.searchParams.get("date_of_birth") || null;
  let date_of_expiry =
    request.nextUrl.searchParams.get("date_of_expiry") || null;
  let issuing_country =
    request.nextUrl.searchParams.get("issuing_country") || null;
  let english_surname =
    request.nextUrl.searchParams.get("english_surname") || null;
  let english_first_name =
    request.nextUrl.searchParams.get("english_first_name") || null;
  let MRZ1 = request.nextUrl.searchParams.get("MRZ1") || null;
  let nationality_code =
    request.nextUrl.searchParams.get("nationality_code") || null;
  let access_code = request.nextUrl.searchParams.get("access_code") || null;

  let params;

  params = {
    passport_number,
    nationality,
    english_name,
    sex,
    date_of_birth,
    date_of_expiry,
    issuing_country,
    english_surname,
    english_first_name,
    MRZ1,
    nationality_code,
    access_code,
  };

  // console.log(params);

  // Check if 'id' is present in the request and if it matches the environment variable
  if (
    !access_code ||
    access_code !== process.env.API_KIOSK_REQUEST_AUTH_STRING
  ) {
    return NextResponse.json(
      {
        message: "Auth String Not Found!",
        params,
      },
      { status: 403 }
    );
  }

  let tokenValue: string | undefined;
  let accountData;
  //   const cookieStore = cookies();
  // const getCookie = getCookies("access_token");
  //   const APIToken = cookieStore.get("access_token");
  //   const nextAuthTokenFull = await cookieStore.get('next-auth.session-token')
  try {
    // https://212.72.29.66/api/?op=account_add&api_password=admin&plan_id=4&creator=printer&type=code
    // `${process.env.API_URL}/sites/${process.env.SITE_TOKEN_OMANTEL}/sessions`,
    let vsgParams;
    vsgParams = {
      op: "account_add",
      api_password: process.env.ANTLABS_API_CREDS,
      plan_name: "MuscatAirport",
      creator: "KIOSK",
      type: "code",
      code_format: "num",
      description: `passport_number: ${passport_number}
      English_Name: ${english_name}
      issuing_country: ${issuing_country}
      english_surname: ${english_surname}
      nationality_code: ${nationality_code}
      sex: ${sex}
      date_of_birth: ${date_of_birth}
      date_of_expiry: ${date_of_expiry}
      `,
    };
    // ######## vSG4 the old one, we need to configure this as well as currently airport has the old model #####
    //212.72.29.34/api/?op=api_modules&api_password=admin   // this is for old vSG currently installed on Muscat Airport
    //     op = api_modules
    // version = 1.01
    // result = ok
    // resultcode = 0
    // modules = ad_start_inject|ad_stop_inject|api_module 1.0|api_modules 1.01|api_password_get 1.01|api_version 1.0|
    // auth_authenticate 1.0|auth_init 1.11|auth_login 1.13|auth_logout 1.12|auth_update 1.03|browser 1.03|data_delete 1.01|
    // data_get 1.01|data_get_keys 1.01|data_get_names 1.01|data_set 1.01|device_status 1.01|firewall_open 1.0.1|publicip_get 1.01|
    // sid_get 1.02|user_add 1.03|user_changepassword 1.02|user_delete 1.01|user_get 1.06|user_update 1.03|vlan_get 1.21|
    // vlan_update 1.11
    // count = 28

    await instance
      .get(
        // `${process.env.ANTLAB_SG5_URL}/?op=account_add&api_password=${process.env.ANTLABS_API_CREDS}&plan_id=4&creator=printer&type=code`
        // #### below is vSG5 .66 which is new vSG
        `${process.env.ANTLAB_SG5_URL}/`,

        {
          params: vsgParams,
          headers: {
            // Authorization: tokenValue,
            "Content-Type": "application/json;charset=utf-8",
          },
        }
      )
      .then((res) => {
        accountData = res.data;
      });

    // const result = await accountData.text();
    // console.log(result)
    // const parsedData = await JSON.parse(result)
    // var result1 = Object.entries(result);

    // console.log(accountData);
    // console.log(`${process.env.ANTLAB_SG5_URL}/`);

    // ################### lets convert it into an Array of key value pairs ############
    let splice_it = await accountData.split("\n");
    // ##### below function is awesome for playing with the values .. will use it in the future as well. ####
    let API_result_vSG = await splice_it
      .map((item) => {
        let parts = item.split("=");
        if (parts.length === 2) {
          let key = parts[0].trim();
          let value = parts[1].trim();
          return { key, value };
        }
        return null;
      })
      .filter((pair) => pair !== null);

    // console.log(API_result_vSG);

    // ############## Error Result Example #####################
    //  "splice_it": [
    //     "op = account_add",
    //     "version = 1.20.1",
    //     "result = error",
    //     "resultcode = 90",
    //     "error = argument values incorrect",

    let wifi_code;
    const resultCheck = await API_result_vSG.map((item) => {
      if (item.key === "result") {
        if (item.value !== "ok")
          return NextResponse.json(
            {
              message: "Something Went Wrong!",
              API_result_vSG,
            },
            { status: 400 }
          );
      }
      if (item.key === "codes") {
        wifi_code = item.value;
      }
    });

    // ################### ADD TO THE DB ###################
    // ################### below data will be added to the DB ##################################
    //let dbParams;
    //dbParams = {
    //  passport_number: passport_number,
    //  nationality: nationality,
    //  english_name: english_name,
    //  sex: sex,
    //  date_of_birth: moment(date_of_birth).toISOString(),
    //  date_of_expiry: moment(date_of_expiry).toISOString(),
    //  issuing_country: issuing_country,
    //  english_surname: english_surname,
    //  english_first_name: english_first_name,
    //  MRZ1: MRZ1,
    //  nationality_code: nationality_code,
    //  wifi_code: wifi_code,
    // };

    //await connectToDB();
    //const passport = await prisma.passport.create({
    //  data: dbParams,
    //});

    // console.log(passport);

    return NextResponse.json(
      {
        message: "User Account Created Successfully! using plan_name",
        wifi_code,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);
    // ##################### SEND EMAIL ON FAIL ##############################
    // await sendMail(
    //   "Log File Creation FAILED!!!",
    //   "malikgen2010@gmail.com",
    //   `Something went wrong with csv and db push .....

    //   ${error}

    //   `
    // );
    return NextResponse.json(
      {
        message: "something went wrong",
        ...error,
      },
      { status: 400 }
    );
  }
}
