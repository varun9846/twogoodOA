import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import instance from "@/util/axiosInstance";
import { MomentInput } from "moment";
// import TokenContext from "../state-management/contexts/TokenStore";

interface Account {
  count: number;
}

// interface AccountQuery {
//   page: number;
//   pageSize: number;
// }

const useAccount = () =>
  useQuery<Account[], Error>({
    queryKey: ["accounts"],
    staleTime: 1 * 60 * 1000, // 1min for the data to be there before refetch,
    keepPreviousData: true, // no jumping up and down during the pagination with this option. Mosh in react 18 second part
    refetchInterval: 1 * 60 * 1000,
    queryFn: () =>
      instance
        .get<Account[]>(
          `https://ezxcess.antlabs.com/api/?op=account_get_all&api_password=${process.env.ANTLABS_URL_CREDS}`
          //   {
          //     params: {
          //       _start: (query.page - 1) * query.pageSize,
          //       _limit: query.pageSize,
          //     },
          //   }
        )
        .then((res) => res.data),
  });

export default useAccount;
