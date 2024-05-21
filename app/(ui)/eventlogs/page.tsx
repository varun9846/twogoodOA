// // @ts-nocheck
// import React from "react";
// import { promises as fs } from "fs";
// import moment from "moment";
// import exportFromJSON from "export-from-json";
// import { Table } from "@radix-ui/themes";
// const { CronJob } = require("cron");

// const SyslogPage = async () => {
//   // ###############  ADD log entries to Array first ############################################################
//   const logArray = [];

//   function addToLogArray(logEntry) {
//     logArray.push(logEntry);
//   }

//   // Read log entries from a file (replace 'path/to/logfile.txt' with your actual file path)
//   const file = await fs.readFile(
//     process.cwd() + "/public/events.log.1",
//     "utf8"
//   );
//   const logEntries = file.split("\n");

//   logEntries.forEach((logEntry) => {
//     addToLogArray(logEntry);
//   });

//   // Display the log array
//   // console.log(logArray);

//   // fs.readFile(
//   //   process.cwd() + "/public/events.log.1",
//   //   "utf8",

//   //   (err, data) => {
//   //     if (err) {
//   //       console.error("Error reading log file:", err);
//   //       return;
//   //     }

//   //     // Split log entries by newline assuming each line is a log entry
//   //     const logEntries = data.split("\n");

//   //     // Add each log entry to the log array
//   //     logEntries.forEach((logEntry) => {
//   //       addToLogArray(logEntry);
//   //     });

//   //     // Display the log array
//   //     console.log(logArray);
//   //   }
//   // );

//   // ###############  END OF ADD log entries to Array first ############################################################

//   // const logLines = [
//   //   // ... (your log lines here)
//   // ];

//   // Define regular expressions to match the login_id, IP address, MAC address, VLAN ID, dates, and time
//   //   const loginIdPattern = /login_id:([0-9_]+)/;
//   //   const ipAddressPattern = /(\d+\.\d+\.\d+\.\d+)/;
//   //   const macAddressPattern = /([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})/;
//   //   const vlanIdPattern = /eth\d+\.\d+/g;
//   //   const datesPattern = /(\d{4}-\d{2}-\d{2})/;
//   //   const timePattern = /(\d{2}:\d{2}:\d{2})/;

//   //   // Iterate through each log entry
//   //   logArray.forEach((logEntry) => {
//   //     // Search for the login_id in the log entry
//   //     const loginIdMatch = logEntry.match(loginIdPattern);

//   //     // Search for the IP address in the log entry
//   //     const ipAddressMatch = logEntry.match(ipAddressPattern);

//   //     // Search for the MAC address in the log entry
//   //     const macAddressMatch = logEntry.match(macAddressPattern);

//   //     // Search for the VLAN ID in the log entry
//   //     const vlanIdMatch = logEntry.match(vlanIdPattern);

//   //     // Search for the date in the log entry
//   //     const dateMatch = logEntry.match(datesPattern);

//   //     // Search for the time in the log entry
//   //     const timeMatch = logEntry.match(timePattern);

//   //     // Check if matches are found for all patterns
//   //     if (
//   //       loginIdMatch &&
//   //       ipAddressMatch &&
//   //       macAddressMatch &&
//   //       vlanIdMatch &&
//   //       dateMatch &&
//   //       timeMatch
//   //     ) {
//   //       // Extract values from the matches
//   //       const loginId = loginIdMatch[1];
//   //       const ipAddress = ipAddressMatch[1];
//   //       const macAddress = macAddressMatch[0];
//   //       const vlanId = vlanIdMatch[1];
//   //       const date = dateMatch[1];
//   //       const time = timeMatch[1];

//   //       // Create a new object with key-value pairs
//   //       const newObject = {
//   //         login_id: loginId,
//   //         ip_address: ipAddress,
//   //         mac_address: macAddress,
//   //         vlan_id: vlanId,
//   //         date: date,
//   //         time: time,
//   //       };

//   //       // Push the new object into the newArray
//   //       logArray.push(newObject);
//   //     } else {
//   //       console.log("Incomplete information in the log entry:", logEntry);
//   //     }
//   //   });

//   //   // Print the resulting array
//   //   console.log(logArray);

//   //   const logEntries = [
//   //     // Your log entries here
//   //   ];

//   //   const newArray = [];

//   //   // Define regular expressions to match the login_id, IP address, MAC address, VLAN ID, dates, and time
//   //   const loginIdPattern = /login_id:([0-9_]+)/;
//   //   const ipAddressPattern = /(\d+\.\d+\.\d+\.\d+)/;
//   //   const macAddressPattern = /([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})/;
//   //   const ethVlanIdPattern = /eth\d+\.\d+/g;

//   //   // Iterate through each log entry
//   //   logArray.forEach((logEntry) => {
//   //     // Search for the login_id in the log entry
//   //     const loginIdMatch = logEntry.match(loginIdPattern);

//   //     // Search for the IP address in the log entry
//   //     const ipAddressMatch = logEntry.match(ipAddressPattern);

//   //     // Search for the MAC address in the log entry
//   //     const macAddressMatch = logEntry.match(macAddressPattern);

//   //     // Search for the VLAN IDs associated with ethX.XXX in the log entry
//   //     const vlanIdsMatch = logEntry.match(ethVlanIdPattern);

//   //     // Check if matches are found for all patterns
//   //     if (loginIdMatch && ipAddressMatch && macAddressMatch && vlanIdsMatch) {
//   //       // Extract values from the matches
//   //       const loginId = loginIdMatch[1];
//   //       const ipAddress = ipAddressMatch[1];
//   //       const macAddress = macAddressMatch[0];
//   //       const vlanIds = vlanIdsMatch.map((vlanId) => vlanId.split(".")[1]);

//   //       // Create a new object with key-value pairs
//   //       const newObject = {
//   //         login_id: loginId,
//   //         ip_address: ipAddress,
//   //         mac_address: macAddress,
//   //         vlan_ids: vlanIds,
//   //       };

//   //       // Push the new object into the newArray
//   //       newArray.push(newObject);
//   //     } else {
//   //       console.log("Incomplete information in the log entry:", logEntry);
//   //     }
//   //   });

//   //   // Print the resulting array
//   //   console.log(newArray);

//   //   const logEntries = [
//   //     // Your log entries here
//   //   ];

//   const newArray = [];

//   // Define regular expressions to match the login_id, IP address, MAC address, VLAN ID, dates, and time, startTime, and endTime
//   const loginIdPattern = /login_id:([0-9_]+)/;
//   const ipAddressPattern = /(\d+\.\d+\.\d+\.\d+)/;
//   const macAddressPattern = /([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})/;
//   const ethVlanIdPattern = /eth\d+\.\d+/g;
//   const startTimePattern = /vlanid:" (\d+) (\d+) (\d+)/;
//   const endTimePattern = startTimePattern[1];

//   const numericValuesPattern = /vlanid:" (\d+) (\d+)/;

//   let firstNumericValue;
//   let secondNumericValue;

//   // Iterate through each log entry
//   logArray.forEach((logEntry) => {
//     const numericValuesMatch = logEntry.match(numericValuesPattern);
//     // Search for the login_id in the log entry
//     const loginIdMatch = logEntry.match(loginIdPattern);

//     // Search for the IP address in the log entry
//     const ipAddressMatch = logEntry.match(ipAddressPattern);

//     // Search for the MAC address in the log entry
//     const macAddressMatch = logEntry.match(macAddressPattern);

//     // Search for the VLAN IDs associated with ethX.XXX in the log entry
//     const vlanIdsMatch = logEntry.match(ethVlanIdPattern);

//     // Search for the startTime in the log entry
//     const startTimeMatch = logEntry.match(startTimePattern);

//     // Search for the endTime in the log entry
//     const endTimeMatch = logEntry.match(endTimePattern);

//     if (numericValuesMatch) {
//       firstNumericValue = numericValuesMatch[1];
//       secondNumericValue = numericValuesMatch[2];

//       // console.log("First Numeric Value:", firstNumericValue);
//       // console.log("Second Numeric Value:", secondNumericValue);
//     } else {
//       // console.log("Numeric values not found in the line");
//     }

//     // Check if matches are found for all patterns
//     if (
//       loginIdMatch &&
//       ipAddressMatch &&
//       macAddressMatch &&
//       vlanIdsMatch &&
//       startTimeMatch &&
//       firstNumericValue &&
//       secondNumericValue &&
//       endTimeMatch
//     ) {
//       // Extract values from the matches
//       // const MSISDN = loginId.split("_")[0];
//       const loginId = loginIdMatch[1];
//       const ipAddress = ipAddressMatch[1];
//       const macAddress = macAddressMatch[0];
//       const vlanIds = vlanIdsMatch.map((vlanId) => vlanId.split(".")[1]);
//       const startTimeUnix = parseInt(firstNumericValue[1], 10);
//       const endTimeUnix = parseInt(secondNumericValue[1], 10);

//       // Convert Unix timestamps to full date and time
//       const startTime = moment
//         .unix(firstNumericValue)
//         .format("MM/DD/YYYY hh:mm:ss");
//       const endTime = moment.unix(secondNumericValue).format("MM/DD/YYYY");

//       // console.log(`${endTimeUnix} ---- i am endTime`);
//       // console.log(`${startTimeUnix} ---- i am startTime`);

//       // Create a new object with key-value pairs
//       const newObject = {
//         // MSISDN: loginId.split("_")[0],
//         USERNAME: loginId,
//         ip_address: ipAddress,
//         mac_address: macAddress,
//         vlan_ids: vlanIds,
//         start_time: startTime,
//         end_time: endTime,
//       };

//       // Push the new object into the newArray
//       newArray.push(newObject);
//     } else {
//       // console.log("Incomplete information in the log entry:", logEntry);
//     }
//   });

//   // Print the resulting array
//   // console.log(newArray);

//   return (
//     <>
//       <h1>HEllo</h1>
//     </>
//   );
// };

// export default SyslogPage;
