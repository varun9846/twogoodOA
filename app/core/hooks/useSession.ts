"use client";
import instance from "@/util/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
// import { cookies } from "next/headers";
// import { getCookies, setCookie, deleteCookie, getCookie } from "cookies-next";

interface Props {
  data: [];
  count: string;
}
interface Session {
  siteToken: number;
  sessionId: number;
  localId: number;
  source: string;
  nasIpAddress: string;
  vlan: string;
  duration: number;
  download: number;
  upload: number;
  macAddress: string;
  ipAddress: string;
  userAgent: string;
  device: string;
  browser: string;
  os: string;
  terminateCause: string;
  sessionUpdatedDatetime: {
    timestamp: number;
  };
  sessionStartDatetime: {
    timestamp: number;
  };
  sessionStartDatetimeLocal: {
    date: string;
  };
  sessionStopDatetime: {
    timestamp: number;
  };
}

interface TokenValue {
  tokenValue: string;
}
interface SessionQuery {
  page: number;
  pageSize: number;
  vlan: number | null;
}

const useSession = (query: SessionQuery) =>
  useQuery<Session[], Error>({
    queryKey: ["sessions", query],
    staleTime: 1 * 60 * 1000, // 1min for the data to be there before refetch,
    keepPreviousData: true, // no jumping up and down during the pagination with this option. Mosh in react 18 second part
    refetchInterval: 1 * 60 * 1000,
    queryFn: () =>
      axios
        .get<Session[]>(`/api//api-session`, {
          params: {
            page: query.page,
            // page: (query.page - 1) * query.pageSize,
            limit: query.pageSize,
            vlan: query.vlan || null,
            order: "desc",
          },
        })
        .then((res) => res.data),
  });

// const useSessions = (query: UserQuery) => {
//   let tokenValue;

//   const cookieStore = cookies();
//   const getCookie = getCookies("access_token");
//   const APIToken = cookieStore.get("access_token");
//   //   const nextAuthTokenFull = await cookieStore.get('next-auth.session-token')

//   tokenValue = APIToken?.value;
//   console.log(`${tokenValue} API TOKEN from useSession hook PAGE`);
//   // console.log(`NExt Auth Token ${tokenValue}`)

//   if (!tokenValue) {
//     const antlabsFetch = instance
//       .post(
//         `https://212.72.29.76:8443/apis/v2/auth/token?orgId=Omantel&userId=apiadmin&password=Apiadmin123`
//       )
//       .then((res) => {
//         const { token, expires_in } = res.data;
//         tokenValue = token;
//       });
//   }

//   const fetchSessions = () => {
//     axios
//       .get(
//         `${process.env.API_URL}/sites/0c42a29e-80e5-4f3e-b723-163032207cb3/sessions`,
//         {
//           //   params: {
//           //     page: (query.page - 1) * query.pageSize,
//           //     limit: query.pageSize,
//           //   },
//           headers: {
//             Authorization: tokenValue,
//             "Content-Type": "application/json;charset=utf-8",
//           },
//         }
//       )
//       .then((res) => res.data.data);
//   };
//   return useQuery<Session[], Error>({
//     queryKey: ["sessions"],
//     //   queryKey: ["sessions", query],
//     queryFn: fetchSessions,
//     // below for the pagination to be smooth when changing page .. otherwise screen will flicker and page will jump up
//     keepPreviousData: true,
//   });
// };

export default useSession;
