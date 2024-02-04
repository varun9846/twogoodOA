import { useQuery } from "@tanstack/react-query";
// import { getCookie, deleteCookie, hasCookie } from "cookies-next";
// import { cookies } from "next/headers";
// import { useContext } from "react";

import axios from "axios";
import { MomentInput } from "moment";
// import TokenContext from "../state-management/contexts/TokenStore";

interface Vlans {
  id: String;
  vlanId: number;
  vlanName: String;
  description: String;
  createdAt: MomentInput;
  updatedAt: MomentInput;
  userId: [];
}

interface VlansQuery {
  page: number;
  pageSize: number;
  vlanId: String;
  vlanName: String;
}

const useVlans = (query: VlansQuery) =>
  useQuery<Vlans[], Error>({
    queryKey: ["vlans"],
    queryFn: () =>
      axios
        .get<Vlans[]>(`/api/vlans`, {
          params: {
            _start: (query.page - 1) * query.pageSize,
            _limit: query.pageSize,
            vlanId: query.vlanId,
            vlanName: query.vlanName,
          },
        })
        .then((res) => res.data),
  });

export default useVlans;
