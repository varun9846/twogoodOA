// @ts-nocheck
"use client";
import React, { useEffect, useState } from "react";
import moment from "moment";
import {
  Box,
  Button,
  Container,
  Flex,
  ScrollArea,
  Select,
  Table,
  Text,
} from "@radix-ui/themes";

import useVlans from "@/app/_unRouted/hooks/useVlans";

const SearchBar = () =>
  // { data, count, tokenValue}: { data:any, count:any, tokenValue:any}

  {
    // console.log(`${tokenValue} ... session component token value`)
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [vlan, setVlan] = useState(null);
    const [vlanId, setVlanId] = useState(null);
    const [vlanName, setVlanName] = useState(null);

    const { data, error, isLoading } = useVlans({
      page,
      pageSize,
      vlanId,
      vlanName,
    });
    console.log(data, "vlanData");

    // useEffect(() => {
    //   if (data) {
    //     setCount(data.sessionData.count);
    //   }
    // }, [data]);

    // console.log(vlan);

    if (error) return <p>{error.message}</p>;

    // const userVlans: MyVlans[] = data;

    return (
      <>
        <Container>
          <Flex justify="end">
            <Box>
              <form class="flex flex-col md:flex-row gap-3">
                <div class="flex">
                  <input
                    type="text"
                    placeholder="Search for the tool you like"
                    class="w-full md:w-80 px-3 h-10 rounded-l border-2 border-sky-500 focus:outline-none focus:border-sky-500"
                  />
                  <button
                    type="submit"
                    class="bg-sky-500 text-white rounded-r px-2 md:px-3 py-0 md:py-1"
                  >
                    Search
                  </button>
                </div>
                <select
                  id="pricingType"
                  name="pricingType"
                  class="w-full h-10 border-2 border-sky-500 focus:outline-none focus:border-sky-500 text-sky-500 rounded px-2 md:px-3 py-0 md:py-1 tracking-wider"
                >
                  <option value="All" selected="">
                    All
                  </option>
                  <option value="vlanName">VLAN NAME</option>
                  <option value="vlanId">Vlan Id</option>
                </select>
              </form>
            </Box>
          </Flex>
        </Container>
      </>
    );
  };

export default SearchBar;
