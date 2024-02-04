// @ts-nocheck
"use client";
import TokenContext from "@/app/state-management/contexts/tokenContext";
import axios from "axios";
import { useContext } from "react";
// const https = require("https");
// const { CronJob } = require("cron");
import instance from '../util/axiosInstance'

// const instance = axios.create({
//   httpsAgent: new https.Agent({
//     rejectUnauthorized: false,
//   }),
// });

const getApiAuthToken = async () => {
  const { value, dispatch } = useContext(TokenContext);

  // const job = new CronJob(
  //   "1 * * * * *",

  // async function () {
  try {
    let apiToken = {};
    let expiresIn;

    const antlabsFetch = await instance
      .post(
        `https://212.72.29.76:8443/apis/v2/auth/token?orgId=Omantel&userId=apiadmin&password=Apiadmin123`
      )
      .then((res) => {
        const { token, expires_in } = res.data;
        apiToken = token;
        expiresIn = expires_in;
        let payload = {
          token: apiToken,
          expiresIn: expires_in,
        };
        dispatch({ type: "ADD", value: payload });
      });
    // const cookieStore = cookies();
    // const session = await getSession();
    // const authToken = cookieStore.get("next-auth.session-token");
    // console.log(session);

    // let token = {};
    // let expires_in;

    // const antlabsFetch = await axios
    //   .get(`http://localhost:3000/api/cron`, {
    //     headers: {
    //       Authorization:
    //         "eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..rvaW22L0m3CGJMv6.pAB3nC_LYji0TvhB5RSFWJTdcgKq3aI1_p1ehkP1QgBdW9ly6lvW5Kw8RwJgKLkWYj_4phtvCCb4zykGjYjNxgTZ1GkLRIOhiSdNbR8iq08g52DkbYwa9eH1DmVE0c7ZiBdr9-0mARsi-JGQlXi1fNOhVetB3YqSH4wY9xjmZn5qnrQ.pwCTF-bamgGMQuNQoq8Myw",
    //       //  "Content-Type": "application/json;charset=utf-8",
    //     },
    //   })
    //   .then((res) => {
    //     const { apiToken, expiresIn } = res.data;
    //     console.log(res.data);
    //     token = apiToken;
    //     expires_in = expiresIn;
    //   });

    // cookies().set({
    //   name: "access_token",
    //   value: apiToken,
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV !== "development",
    //   sameSite: "strict",
    //   maxAge: expiresIn,
    //   path: "/",
    // });

    // const antlabsSessionFetch = instance
    //   .get(
    //     `https://212.72.29.76:8443/apis/v2/sites/0c42a29e-80e5-4f3e-b723-163032207cb3/sessions`,
    //     {
    //       headers: {
    //         Authorization: token,
    //         "Content-Type": "application/json;charset=utf-8",
    //       },
    //     }
    //   )
    //   .then((res) => {
    //     console.log(
    //       `${res.data} ----- This data is fetched from layout`
    //     );
    //   });
    console.log(`Token Got from getApiAuthToken with CronJob ${apiToken}`);
    // setAuthToken(token);
    // apiToken(token);
  } catch (error) {
    console.log(error);
  }
  // },
  //   null,
  //   true,
  //   "America/Los_Angeles"
  // );
};

export default getApiAuthToken;
