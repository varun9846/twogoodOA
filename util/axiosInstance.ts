import axios from "axios";
const https = require("https");

// import { parseCookies } from "nookies";

// const baseURL = `${process.env.NEXT_PUBLIC_SERVER_IP}/api/v1`;
// const baseURL = `/api/v1/`;
// import * as axios from "axios";
// axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;
// const instance = axios.create({
//   // .. where we make our configurations
//   baseURL: baseURL,
// });

const defaultOptions = {
  baseURL: "https://212.72.29.76:8443/apis/v2",
  headers: {
    "Content-Type": "application/json;charset=utf-8",
  },
};

// let instance = axios.create(defaultOptions);

// // Set the AUTH token for any request
// instance.interceptors.request.use(function (config) {
//   //   const token = localStorage.getItem("token");
//   config.headers.Authorization = config.headers.common["Authorization"];
//   return config;
// });

export const instance = axios.create({
  baseURL: "https://212.72.29.76:8443/apis/v2",
  headers: {
    Authorization: axios.defaults.headers.common.Authorization,
    "Content-Type": "application/json;charset=utf-8",
  },
  httpsAgent: new https.Agent({
    rejectUnauthorized: false,
  }),
});
export const localInstance = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    Authorization: axios.defaults.headers.common.Authorization,
    "Content-Type": "application/json;charset=utf-8",
  },
  httpsAgent: new https.Agent({
    rejectUnauthorized: false,
  }),
});

// instance.interceptors.request.use(
//   (config) => {
//     if (!config.headers.Authorization) {
//       // const token = localStorage?.getItem('jwtToken') || null;
//       const token = null;

//       const cookie = parseCookies().jwtToken;
//       // console.log(cookie);
//       // console.log(token, 'i am axiosConfig');

//       if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//       } else if (cookie) {
//         config.headers.Authorization = `Bearer ${cookie}`;
//       }
//     }

//     return config;
//   },
//   (error) => {
//     console.log(error);
//   }
// );

export default instance;
