// import axios from "axios";
// import { cookies } from "next/headers";
// // import setAuthToken from "./setApiToken";
// // import apiToken from "./apiToken";
// import { NextRequest, NextResponse } from "next/server";
// import { NextApiRequest, NextApiResponse } from "next";
// const https = require("https");
// const { CronJob } = require("cron");
// import { setCookie } from "cookies-next";
// import { string } from "zod";

// // let cookieStore = cookies();
// const instance = axios.create({
//   httpsAgent: new https.Agent({
//     rejectUnauthorized: false,
//   }),
// });

// export async function GET(request: NextRequest) {
//   // const job = new CronJob(
//   //   "20 * * * * *",
//   // async function () {
//   try {
//     let apiToken;
//     let expiresIn;
//     const antlabsFetch = await instance
//       .post(
//         `https://212.72.29.76:8443/apis/v2/auth/token?orgId=Omantel&userId=apiadmin&password=Apiadmin123`
//       )
//       .then((res) => {
//         const { token, expires_in } = res.data;
//         console.log(apiToken);
//         apiToken = token;
//         expiresIn = expires_in;
//       });

//     // setCookie("api-token", token, {
//     //   request,
//     //   response,
//     //   maxAge: expiresIn,
//     // });
//     cookies().set({
//       name: "access_token",
//       value: apiToken,
//       httpOnly: true,
//       secure: process.env.NODE_ENV !== "development",
//       sameSite: "strict",
//       maxAge: expiresIn,
//       path: "/",
//     });

//     // const antlabsSessionFetch = instance
//     //   .get(
//     //     `https://212.72.29.76:8443/apis/v2/sites/0c42a29e-80e5-4f3e-b723-163032207cb3/sessions`,
//     //     {
//     //       headers: {
//     //         Authorization: token,
//     //         "Content-Type": "application/json;charset=utf-8",
//     //       },
//     //     }
//     //   )
//     //   .then((res) => {
//     //     console.log(
//     //       `${res.data} ----- This data is fetched from layout`
//     //     );
//     //   });
//     // console.log(
//     //   `Token Got from getApiAuthToken with CronJob from server ${apiToken}`
//     // );
//     //    setAuthToken(token);
//     //    apiToken(token);

//     // const response = NextResponse.json(
//     //   {
//     //     message: "it worked",
//     //   },
//     //   { status: 200 }
//     // );

//     // return response.cookies.set({
//     //   name: "access_token",
//     //   value: token,
//     //   httpOnly: true,
//     //   // secure: process.env.NODE_ENV !== "development",
//     //   sameSite: "strict",
//     //   maxAge: expiresIn,
//     //   path: "/",
//     // });
//     return NextResponse.json(
//       {
//         apiToken,
//         expiresIn,
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     return NextResponse.json(
//       {
//         Message: error.message,
//       },
//       { status: 500 }
//     );
//   }
//   //   },
//   //   null,
//   //   true,
//   //   "America/Los_Angeles"
//   // );
// }
