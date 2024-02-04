import { useQuery } from "@tanstack/react-query";
// import { getCookie, deleteCookie, hasCookie } from "cookies-next";
// import { cookies } from "next/headers";
// import { useContext } from "react";

import axios from "axios";
import { MomentInput } from "moment";
// import TokenContext from "../state-management/contexts/TokenStore";

interface User {
  id: String;
  name: String;
  email: String;
  role: String;
  isActive: String;
  organization: String;
  createdAt: MomentInput;
  updatedAt: MomentInput;
}

interface UserQuery {
  page: number;
  pageSize: number;
}

// const {
//   data: data,
//   error,
//   isLoading,
// } = useQuery({
//   queryKey: ["sessions"],
//   queryFn: () =>
//     axios
//       .get(
//         `https://212.72.29.76:8443/apis/v2/sites/0c42a29e-80e5-4f3e-b723-163032207cb3/sessions`,
//         {
//           //   params: {
//           //     page: (query.page - 1) * query.pageSize,
//           //     limit: query.pageSize,
//           //   },
//           headers: {
//             Authorization: tokenValue,
//             "Content-Type": "application/json;charset=utf-8",
//             // "Access-Control-Allow-Origin": "*",
//             // 'Access-Control-Allow-Credentials':true,
//             // credentials: 'same-origin',
//           },
//         }
//       )
//       .then((res) => res.data),
// });

// const useUsers = async (query: UserQuery) => {
//   // const { data, error, loading, setTokenState } = useContext(TokenContext);

//   const fetchUsers = () =>
//     axios
//       .get<User[]>(`/api/users`, {
//         params: {
//           _start: (query.page - 1) * query.pageSize,
//           _limit: query.pageSize,
//         },
//       })
//       .then((res) => res.data);

//   return useQuery<User[], Error>({
//     queryKey: ["users", query],
//     queryFn: fetchUsers,
//     // below for the pagination to be smooth when changing page .. otherwise screen will flicker and page will jump up
//     keepPreviousData: true,
//     staleTime: 1 * 60 * 1000, // 1min for the data to be there before refetch
//   });
// };

const useUsers = (query: UserQuery) =>
  useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: () =>
      axios
        .get<User[]>(`/api/users`, {
          params: {
            _start: (query.page - 1) * query.pageSize,
            _limit: query.pageSize,
          },
        })
        .then((res) => res.data),
  });

export default useUsers;
