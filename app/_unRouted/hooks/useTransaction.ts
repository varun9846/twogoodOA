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
interface Transaction {
  transactionId: number;
  userId: number;
  siteId: number;
  planName: string;
  planType: string;
  amount: string;
  ipAddress: number;
  macAddress: number;
  billingId: number;
  creator: string;
  guestName: string;
  guestNumber: string;
  roomNumber: string;
  vipStatus: string;
  arrivalDate: {
    timezone: {
      name: string;
      transaction: [
        {
          ts: number;
          time: number;
          offset: number;
          isdst: boolean;
          abbr: string;
        }
      ];
      location: {
        country_code: string;
        latitude: number;
        longitude: number;
        comments: string;
      };
    };
    offset: number;
    timestamp: number;
  };
  departureDate: {
    timezone: {
      name: string;
      transitions: [
        {
          ts: number;
          time: number;
          offset: number;
          isdst: boolean;
          abbr: string;
        }
      ];
      location: {
        country_code: string;
        latitude: number;
        logitude: number;
        comments: string;
      };
    };
    offset: number;
    timestamp: number;
  };
  custom1: string;
  custom2: string;
  custom3: string;
  custom4: string;
  custom5: string;
  custom6: string;
  custom7: string;
  custom8: string;
  custom9: string;
  custom10: string;
  transactionDatetime: {
    timezone: {
      name: string;
      transitions: [
        {
          ts: string;
          time: string;
          offset: string;
          isdst: boolean;
          abbr: string;
        }
      ];
      location: {
        country_code: string;
        latitude: number;
        longitude: number;
        comments: string;
      };
    };
    offset: number;
    timestamp: number;
  };
  transactionDatetimeLocal: {
    timezone: {
      name: string;
      transitions: [
        {
          ts: number;
          time: number;
          offset: number;
          isdst: boolean;
          abbr: string;
        }
      ];
      location: {
        country_code: string;
        latitude: number;
        longitude: number;
        comments: string;
      };
    };
    offset: number;
    timestamp: number;
  };
  createdDatetime: {
    timezone: {
      name: string;
      transitions: [
        {
          ts: number;
          time: number;
          offset: number;
          isdst: boolean;
          abbr: string;
        }
      ];
      location: {
        country_code: string;
        latitude: number;
        longitude: number;
        comments: string;
      };
    };
    offset: number;
    timestamp: number;
  };
  updatedDatetime: {
    timezone: {
      name: string;
      transitions: [
        {
          ts: number;
          time: number;
          offset: number;
          isdst: boolean;
          abbr: string;
        }
      ];
      location: {
        country_code: string;
        latitude: number;
        longitude: number;
        comments: string;
      };
    };
    offset: number;
    timestamp: number;
  };
}
interface TokenValue {
  tokenValue: string;
}
interface TransactionQuery {
  page: number;
  pageSize: number;
  vlan: number | null;
  transactionDateTimeStart: Date | null;
  transactionDateTimeEnd: Date | null;
  limit: 10000;
  order: "desc";
}

const useTransaction = (query: TransactionQuery) =>
  useQuery<Transaction[], Error>({
    queryKey: ["transactions", query],
    staleTime: 1 * 60 * 1000, // 1min for the data to be there before refetch,
    keepPreviousData: true, // no jumping up and down during the pagination with this option. Mosh in react 18 second part
    refetchInterval: 1 * 60 * 1000,
    queryFn: () =>
      axios
        .get<Transaction[]>(`/api/api-transaction`, {
          params: {
            page: query.page,
            // page: (query.page - 1) * query.pageSize,
            limit: query.pageSize,
            transactionDateTimeStart: query.transactionDateTimeStart,
            transactionDateTimeEnd: query.transactionDateTimeEnd,
            sort: "desc",
          },
        })
        .then((res) => res.data),
  });

export default useTransaction;
