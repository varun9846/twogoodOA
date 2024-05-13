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

import useSession from "@/app/_unRouted/hooks/useSession";
import useVlans from "@/app/_unRouted/hooks/useVlans";
import vlanSearchBar from "./vlanSearchBar";
import SearchBar from "./vlanSearchBar";

//  export interface CommonProps {
//     name: string;
//     href: string;
// }

// export interface MyProps {
//     name: string;
//     on: boolean;
//     children: Array<CommonProps>;
// }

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

interface MySession {
  sessionData: [];
  count: string;
  data: object;
  children: Array<Session>;
}

const SessionComponent = () =>
  // { data, count, tokenValue}: { data:any, count:any, tokenValue:any}

  {
    // console.log(`${tokenValue} ... session component token value`)
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [vlan, setVlan] = useState(null);
    const [count, setCount] = useState(null);

    const { data, error, isLoading } = useSession({ page, pageSize, vlan });

    useEffect(() => {
      if (data) {
        setCount(data.sessionData.count);
      }
    }, [data]);

    console.log(vlan);

    if (error) return <p>{error.message}</p>;

    const userSessions: MySession[] = data?.sessionData?.data.session;

    return (
      <>
        <Container>
          <Flex justify="between">
            <Box>
              <Text mr="2">{count ? "Current Sessions:" : ""}</Text>
              <Text>{count ? count : ""}</Text>
            </Box>
          </Flex>

          <div className="mb-5 mt-4">
            <Flex justify="between">
              <Box>
                <Button
                  mr="5"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  Previous Page
                </Button>
                <Button onClick={() => setPage(page + 1)}>Next Page</Button>
              </Box>

              <Flex justify="start">
                {/* <Box mr="5">Filter by Vlan</Box> */}
                <SearchBar />
                {/* <Box>
                  <Select.Root
                    position="popper"
                    defaultValue=""
                    value={vlan}
                    onValueChange={(value) => {
                      setVlan(value), setPage(1);
                    }}
                  >
                    <Select.Trigger />
                    <Select.Content
                      className="width=50"
                      position="popper"
                      sideOffset={5}
                    >
                      <Select.Group>
                        <Select.Label>filter by Vlan</Select.Label>
                        <Select.Item value="105">105</Select.Item>
                        <Select.Item value="273">273</Select.Item>
                        <Select.Item value="620">620</Select.Item>
                        <Select.Item value="621">621</Select.Item>
                        <Select.Item value="623">623</Select.Item>
                        <Select.Item value="634">634</Select.Item>
                      </Select.Group>
                    </Select.Content>
                  </Select.Root>
                </Box> */}
              </Flex>
            </Flex>
          </div>
          <ScrollArea type="always" scrollbars="both" style={{ height: 900 }}>
            <Table.Root>
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeaderCell>SiteToken</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>SessionID</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>LocalID</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Source</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>NasIpAddress</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Vlan</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Duration</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Download</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Upload</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>MacAddress</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>IpAddress</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>UserAgent</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Device</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Browser</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>OS</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>
                    TerminateCause
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>
                    SessionUpdatedDatetime
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>
                    SessionStartDatetime
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>
                    SessionStartDatetimeLocal
                  </Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>
                    SessionStopDatetime
                  </Table.ColumnHeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {userSessions?.map((session, index) => (
                  <Table.Row key={index}>
                    <Table.RowHeaderCell>
                      {session.siteToken}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {session.sessionId}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>{session.localId}</Table.RowHeaderCell>
                    <Table.RowHeaderCell>{session.source}</Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {session.nasIpAddress}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>{session.vlan}</Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {session.duration}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {session.download}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>{session.upload}</Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {session.macAddress}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {session.ipAddress}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {session.userAgent}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>{session.device}</Table.RowHeaderCell>
                    <Table.RowHeaderCell>{session.browser}</Table.RowHeaderCell>
                    <Table.RowHeaderCell>{session.os}</Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {session.terminateCause}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {moment
                        .unix(session.sessionUpdatedDatetime.timestamp)
                        .format("DD/MM/YYYY, h:mm:ss a")}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {moment
                        .unix(session.sessionStartDatetime.timestamp)
                        .format("DD/MM/YYYY, h:mm:ss a")}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {session.sessionStartDatetimeLocal.date}
                    </Table.RowHeaderCell>
                    {session.sessionStopDatetime.timestamp ? (
                      <Table.RowHeaderCell>
                        {moment
                          .unix(session.sessionStopDatetime.timestamp)
                          .format("DD/MM/YYYY, h:mm:ss a")}
                      </Table.RowHeaderCell>
                    ) : null}
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </ScrollArea>
        </Container>
      </>
    );
  };

export default SessionComponent;
