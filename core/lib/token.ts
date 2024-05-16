import axios from "axios";
const https = require("https");

const instance = axios.create({
  httpsAgent: new https.Agent({
    rejectUnauthorized: false,
  }),
});

export const connectToAntlabs = async () => {
  let jwt;

  try {
    const antlabsFetch = await instance
      .post(
        `https://212.72.29.76:8443/apis/v2/auth/token?orgId=Omantel&userId=apiadmin&password=Apiadmin123`
      )
      .then((res) => {
        jwt = res.data.token;
      });

    console.log(jwt);
    return jwt;
  } catch (error) {
    console.log(error);
  }
};
