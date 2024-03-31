// @ts-nocheck
"use client";
import React, { useState, useEffect } from "react";
import moment from "moment";
import {
  Button,
  Box,
  Container,
  ScrollArea,
  Flex,
  Table,
  Text,
} from "@radix-ui/themes";
import DatePicker from "react-datepicker";
import useTransactions from "../../hooks/useTransaction";
import { start } from "repl";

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

let date = moment.utc().format("YYYY-MM-DD HH:mm");
// let date = moment.utc().subtract(1, "hours").format("YYYY,MM-DD HH:mm");

console.log(date); // 2015-09-13 03:39:27

let stillUtc = moment.utc(date).toDate();
let local = moment(stillUtc).local().format("YYYY-MM-DD HH:mm");

let localOneHour = moment(stillUtc)
  .local()
  .subtract(1, "hours")
  .format("YYYY-MM-DD HH:mm");

console.log(local); // 2015-09-13 09:39:27
console.log(localOneHour);
// let localOneHourBefore = local
//   .subtract(1, "hours")
//   .format("YYYY,MM-DD HH:mm:ss");

// console.log(localOneHourBefore);
let momentOneHourbefore = moment
  .utc()
  .subtract(1, "hours")
  .format("YYYY,MM-DD HH:mm:ss");

console.log(`${momentOneHourbefore} ... moment one hour before `); // 👉️ 2023-07-26T07:23:49.670Z
let currentDate = new Date();

function addHours(date, hours) {
  date.setTime(date.getTime() + hours * 60 * 60 * 1000);

  return date;
}

// ✅ Add 1 hour to the current date
const oneHour = addHours(new Date(), 1);
console.log(`${oneHour} ... result1 the original`); // 👉️ 2023-07-26T07:23:49.670Z

let momentHour = moment().hours() - 1;
let momentMinutes = moment().minutes();
console.log(`${momentHour} ---- moment hour`);
console.log(`${momentMinutes} ---- moment minute`);

let finalResult =
  oneHour.getDate() +
  "-" +
  parseInt(oneHour.getMonth() + 1) +
  "-" +
  oneHour.getFullYear() +
  " " +
  oneHour.getMinutes() +
  ":" +
  oneHour.getSeconds();

console.log(`${finalResult} -------- check the final result of after one hour`);
// Session start Get Date and Time
let sessionStartDateTimeStart =
  currentDate.getDate() +
  "-" +
  parseInt(currentDate.getMonth() + 1) +
  "-" +
  currentDate.getFullYear() +
  " " +
  currentDate.getMinutes() +
  ":" +
  currentDate.getSeconds();

// Session End Get Date and Time
let sessionStartDateTimeEnd =
  oneHour.getDate() +
  "-" +
  parseInt(oneHour.getMonth() + 1) +
  "-" +
  oneHour.getFullYear() +
  " " +
  oneHour.getMinutes() +
  ":" +
  oneHour.getSeconds();

// How to get Day, month and year from the date
let initialYesterday =
  currentDate.getDate() -
  1 +
  "-" +
  parseInt(currentDate.getMonth() + 1) +
  "-" +
  currentDate.getFullYear();
let initialDate =
  currentDate.getDate() +
  "-" +
  parseInt(currentDate.getMonth() + 1) +
  "-" +
  currentDate.getFullYear();

// Instantiate another object (based on the current), so we won't mutate the currentDate object
let yesterday = new Date(currentDate);
yesterday.setDate(yesterday.getDate() - 1);

const TransactionComponent = () =>
  // {data, count}: Props
  {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [vlan, setVlan] = useState(null);
    const [count, setCount] = useState(null);
    const [startDate, setStartDate] = useState<Date | null>(yesterday);
    const [endDate, setEndDate] = useState<Date | null>(new Date());
    const [transactionDateTimeStart, setTransactionDateTimeStart] =
      useState(initialYesterday);
    const [transactionDateTimeEnd, setTransactionDateTimeEnd] =
      useState(initialDate);

    const { data, error, isLoading } = useTransactions({
      page,
      pageSize,
      transactionDateTimeStart,
      transactionDateTimeEnd,
    });

    // useEffect(() => {
    //   if (data) {
    //     return setCount(data?.transactionData?.count);
    //   }
    // }, [startDate]);
    // useEffect(() => {
    //   console.log(transactionDateTimeStart, transactionDateTimeEnd);
    // }, [transactionDateTimeEnd, transactionDateTimeStart]);

    const handleChangeData = (date) => {
      if (date) {
        setStartDate(date);
        setTransactionDateTimeStart(
          startDate.getDate() +
            "-" +
            parseInt(startDate.getMonth() + 1) +
            "-" +
            startDate.getFullYear()
        );
        console.log(
          transactionDateTimeStart,
          transactionDateTimeEnd,
          startDate
        );
      }
      // return setStartDate(new Date);
    };
    const handleChangeEndData = (date) => {
      if (date) {
        setEndDate(date);
        setTransactionDateTimeEnd(
          endDate.getDate() +
            "-" +
            parseInt(endDate.getMonth() + 1) +
            "-" +
            endDate.getFullYear()
        );
      }

      // return setEndDate(null);
    };

    console.log(sessionStartDateTimeStart, sessionStartDateTimeEnd);

    if (error) return <p>{error.message}</p>;

    // const [data, setData] = useState()
    // const [count, setCount] = useState()

    //  "user": [
    //             {
    //                 "transactionId": "202311080951422935151",
    //                 "userId": "test",
    //                 "siteId": "1",
    //                 "planName": "Khoula Hospital",
    //                 "planType": "fixed_duration",
    //                 "amount": "0.00",
    //                 "ipAddress": "",
    //                 "macAddress": "",
    //                 "billingId": "",
    //                 "creator": "admin",
    //                 "guestName": "",
    //                 "guestNumber": "",
    //                 "roomNumber": "",
    //                 "vipStatus": "",
    //                 "arrivalDate": {
    //                     "timezone": {
    //                         "name": "UTC",
    //                         "transitions": [
    //                             {
    //                                 "ts": -9223372036854775808,
    //                                 "time": "-292277022657-01-27T08:29:52+0000",
    //                                 "offset": 0,
    //                                 "isdst": false,
    //                                 "abbr": "UTC"
    //                             }
    //                         ],
    //                         "location": {
    //                             "country_code": "??",
    //                             "latitude": 0,
    //                             "longitude": 0,
    //                             "comments": "?"
    //                         }
    //                     },
    //                     "offset": 0,
    //                     "timestamp": -62169984000
    //                 },
    //                 "departureDate": {
    //                     "timezone": {
    //                         "name": "UTC",
    //                         "transitions": [
    //                             {
    //                                 "ts": -9223372036854775808,
    //                                 "time": "-292277022657-01-27T08:29:52+0000",
    //                                 "offset": 0,
    //                                 "isdst": false,
    //                                 "abbr": "UTC"
    //                             }
    //                         ],
    //                         "location": {
    //                             "country_code": "??",
    //                             "latitude": 0,
    //                             "longitude": 0,
    //                             "comments": "?"
    //                         }
    //                     },
    //                     "offset": 0,
    //                     "timestamp": -62169984000
    //                 },
    //                 "custom1": "",
    //                 "custom2": "",
    //                 "custom3": "",
    //                 "custom4": "",
    //                 "custom5": "",
    //                 "custom6": "",
    //                 "custom7": "",
    //                 "custom8": "",
    //                 "custom9": "",
    //                 "custom10": "",
    //                 "transactionDatetime": {
    //                     "timezone": {
    //                         "name": "UTC",
    //                         "transitions": [
    //                             {
    //                                 "ts": -9223372036854775808,
    //                                 "time": "-292277022657-01-27T08:29:52+0000",
    //                                 "offset": 0,
    //                                 "isdst": false,
    //                                 "abbr": "UTC"
    //                             }
    //                         ],
    //                         "location": {
    //                             "country_code": "??",
    //                             "latitude": 0,
    //                             "longitude": 0,
    //                             "comments": "?"
    //                         }
    //                     },
    //                     "offset": 0,
    //                     "timestamp": 1699437102
    //                 },
    //                 "transactionDatetimeLocal": {
    //                     "timezone": {
    //                         "name": "UTC",
    //                         "transitions": [
    //                             {
    //                                 "ts": -9223372036854775808,
    //                                 "time": "-292277022657-01-27T08:29:52+0000",
    //                                 "offset": 0,
    //                                 "isdst": false,
    //                                 "abbr": "UTC"
    //                             }
    //                         ],
    //                         "location": {
    //                             "country_code": "??",
    //                             "latitude": 0,
    //                             "longitude": 0,
    //                             "comments": "?"
    //                         }
    //                     },
    //                     "offset": 0,
    //                     "timestamp": 1699437102
    //                 },
    //                 "createdDatetime": {
    //                     "timezone": {
    //                         "name": "UTC",
    //                         "transitions": [
    //                             {
    //                                 "ts": -9223372036854775808,
    //                                 "time": "-292277022657-01-27T08:29:52+0000",
    //                                 "offset": 0,
    //                                 "isdst": false,
    //                                 "abbr": "UTC"
    //                             }
    //                         ],
    //                         "location": {
    //                             "country_code": "??",
    //                             "latitude": 0,
    //                             "longitude": 0,
    //                             "comments": "?"
    //                         }
    //                     },
    //                     "offset": 0,
    //                     "timestamp": 1699437102
    //                 },
    //                 "updatedDatetime": {
    //                     "timezone": {
    //                         "name": "UTC",
    //                         "transitions": [
    //                             {
    //                                 "ts": -9223372036854775808,
    //                                 "time": "-292277022657-01-27T08:29:52+0000",
    //                                 "offset": 0,
    //                                 "isdst": false,
    //                                 "abbr": "UTC"
    //                             }
    //                         ],
    //                         "location": {
    //                             "country_code": "??",
    //                             "latitude": 0,
    //                             "longitude": 0,
    //                             "comments": "?"
    //                         }
    //                     },
    //                     "offset": 0,
    //                     "timestamp": 1699437102
    //                 }
    //             },

    // const transactions: Session[] = data
    const transactions: Transaction[] = data?.transactionData?.data.user;

    return (
      <>
        <Container>
          <Flex justify="between">
            <Box>
              <Text mr="2">{count ? "current transactions:" : ""}</Text>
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
              <Flex justify="start" align="center">
                <Box mr="2">
                  <Text>Select Start Date:</Text>
                </Box>
                <Box>
                  <DatePicker
                    showIcon
                    selected={startDate}
                    onChange={(data) => {
                      setStartDate(data),
                        setTransactionDateTimeStart(
                          data?.getDate() +
                            "-" +
                            parseInt(data?.getMonth() + 1) +
                            "-" +
                            data?.getFullYear()
                        ),
                        setPage(1);
                    }}
                    // onChange={(data: Date) => handleChangeData(data)}
                    dateFormat="dd-MM-yyyy"
                    wrapperClassName="w-[10%]"
                    className="border"
                  />
                </Box>
                <Box>
                  <Flex justify="between" align="center">
                    <Box ml="2">
                      <Text>Select End Date:</Text>
                    </Box>
                    <Box ml="2">
                      <DatePicker
                        showIcon
                        selected={endDate}
                        onChange={(data) => {
                          setEndDate(data),
                            setTransactionDateTimeEnd(
                              data?.getDate() +
                                "-" +
                                parseInt(data?.getMonth() + 1) +
                                "-" +
                                data?.getFullYear()
                            ),
                            setPage(1);
                        }}
                        dateFormat="dd-MM-yyyy"
                        wrapperClassName="w-[10%]"
                        className="border"
                      />
                    </Box>
                  </Flex>
                  {/* <Select.Root  
 position="popper"
 defaultValue=''
 
 value={vlan}
 onValueChange={(value) => {
    setVlan(value),
    setPage(1)
 } }
 >
  <Select.Trigger />
  <Select.Content className="width=50" position="popper" sideOffset={5}>
  <Select.Group >
  <Select.Label>filter by Vlan</Select.Label>
  <Select.Item value="105">105</Select.Item>
  <Select.Item value="105">273</Select.Item>
  <Select.Item value="620">620</Select.Item>
  <Select.Item value="621">621</Select.Item>
  </Select.Group>
  </Select.Content>
</Select.Root> */}
                </Box>
              </Flex>
            </Flex>
          </div>

          <ScrollArea type="always" scrollbars="both" style={{ height: 900 }}>
            <Table.Root>
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeaderCell>TransactionId</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>UserId</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>SiteId</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>PlanName</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>PlanType</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Amount</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>IpAddress</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>MacAddress</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>BillingId</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>Creator</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>GuestName</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>GuestNumber</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>RoomNumber</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>VipStatus</Table.ColumnHeaderCell>
                  <Table.ColumnHeaderCell>
                    TransactionTime
                  </Table.ColumnHeaderCell>
                  {/* <Table.ColumnHeaderCell>DepartureDate</Table.ColumnHeaderCell> */}
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {transactions?.map((transaction, index) => (
                  <Table.Row key={index}>
                    <Table.RowHeaderCell>
                      {transaction.transactionId}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.userId}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.siteId}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.planName}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.planType}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.amount}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.ipAddress}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.macAddress}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.billingId}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.creator}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.guestName}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.guestNumber}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.roomNumber}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {transaction.vipStatus}
                    </Table.RowHeaderCell>
                    <Table.RowHeaderCell>
                      {moment
                        .unix(transaction.transactionDatetime.timestamp)
                        .format("DD/MM/YYYY, h:mm:ss a")}
                    </Table.RowHeaderCell>
                    {/* <Table.RowHeaderCell>{moment.unix(transaction.transactionDatetime.timestamp).format("DD/MM/YYYY, h:mm:ss a")}</Table.RowHeaderCell> */}
                    {/* <Table.RowHeaderCell>{moment.unix(transaction.departureDate.timestamp).format("DD/MM/YYYY, h:mm:ss a")}</Table.RowHeaderCell> */}
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </ScrollArea>
        </Container>
      </>
    );
  };

export default TransactionComponent;
