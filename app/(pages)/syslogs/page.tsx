// import React from 'react'
// import { promises as fs } from 'fs';
// import moment from 'moment';
// import exportFromJSON from 'export-from-json'
// import { Table } from '@radix-ui/themes';
// const { CronJob } = require('cron');





// const SyslogPage = async () => {

// let data2:any = []
// let data3:any = []
// let data4:any = []
// let data5:any = []
// let finalData:any = []


// let keys = [
//      "month","date","time","device","intercept","TM","IF",'OF',"IFS","UID","UID_Instance","BID","MAC","PRO","OSA","ODA","SA","DA","MET","HOST","UA","URI"
// ]

// // month,date,time,device,intercept,TM,IF,OF,IFS,UID,BID,MAC,PRO,OSA,ODA,SA,DA,MET,HOST,UA,URI
// interface Logs {
//     month: string,
//     date: string;
//     time: string;
//     device: string;
//     intercept: string;
//     TM: string;
//     IF: string;
//     OF: string;
//     IFS: string;
//     UID: string;
//     UID_Instance: string;
//     BID: string;
//     MAC: string;
//     PRO: string;
//     OSA: string;
//     ODA: string;
//     SA: string;
//     DA: string;
//     MET: string;
//     HOST: string;
//     UA: string;
//     URI: string;
    
// }

// // Oct 16 15:09:36
// // SG-1
// // lawful_intercept:
// // TM=0.0                  epoc time
// // IF=eth0.100             downstream vlan
// // OF=eth1                 upstream warn, should always be eth1
// // IFS=eth0.100            
// // UID=372196,1            * user id/access code, number behind the comma is the sharing instance
// // BID=96879512243         * billing ID (Radius user id, credit card transaction idText, pms room number)
// // MAC=B2:EB:2E:7C:09:B2   * Mac address
// // PRO=6                   Protocol (1:icmp, 6:textSpanContainsPosition, 17:udp)
// // OSA=10.128.85.251:52038 * original source ip address and port (before NAT)
// // ODA=164.90.119.11:443   * original destination ip address and port (before Nat)
// // SA=212.72.29.66:52038   Source ip address and port
// // DA=164.90.119.11:443    Destination ip address and port
// // MET=OTHER               
// // HOST=sgp.imo.im         destination http server (only available for URL logs)
// // UA=
// // URI=                    Destination http URI(only available for URL logs)

// // Oct 16 15:09:36 SG-1 lawful_intercept: TM=0.0 IF=eth0.100 OF=eth1 IFS=eth0.100 UID=372196,1 BID=96879512243 MAC=B2:EB:2E:7C:09:B2 PRO=6 OSA=10.128.85.251:52038 ODA=164.90.119.11:443 SA=212.72.29.66:52038 DA=164.90.119.11:443 MET=OTHER HOST=sgp.imo.im UA= URI=


// // const file = await fs.readFile(process.cwd() + '/public/syslogs.log.1', 'utf8');
// // const result = await file
// // const array = result.split("\n")
// // var dataArray = [];
// // for(var i=0; i<array.length; i++){
// //   if(array[i] == ''){continue}
// //   let tempArray = []
// //   tempArray = array[i].split(",");
// //   dataArray.push(tempArray)
// // };

// // let json = {};
// // var c = 1;
// // dataArray.forEach( (e1) =>{
// //  let isdate = true;
// //   var tempjson = {};
// //   e1.forEach( (e2) =>{
// //     var key;
// //     if(isdate )  {
// //         key = 'date';
// //         tempjson[key] = e2;
// //         isdate = false;
// //     }
// //     else if(e2.includes("TM")){
// //         key = "TM";
// //         tempjson[key]= e2.split("TM=")[1]
// //     }
// //     else{
// //         var arr = e2.split("=");
// //         key  = arr[0].trim();
// //         tempjson[key] = arr[1];
// //     }
// //   })
// //   json[c] = tempjson;
// //   c++
// // });

// // console.log(json)

// try {
//     // const res = await fetch(`https://ezxcess.antlabs.com/api/?op=session_monitor_get_all&api_password=admin`);
//     const file = await fs.readFile(process.cwd() + '/public/syslogs.log.1', 'utf8');
//     const result = await file
//     // console.log(result[7]);
//     let data = []
    
//     // let splice_it = result.split('\n').join(',').split('record_*').join(',').split(',')
//     let splice_it = result.split('\n')

//     const addArray = data.push(splice_it)
//     // console.log(data[0])

// // @ts-ignore
//     const mapIt = await data.map(obj => {
//         // console.log(obj[0])
//         obj.map(i => {
//             data2.push(i)
//         })
//         // @ts-ignore
//         data2.map(i => {
//             // console.log( i)
//         data3.push(i)
//         })
//         // @ts-ignore

//         // data3.map(i => {
//         //    let record = i.split("TM=").join('').split("IF=").join('').split("OF=").join('').split("IFS=").join('').split("UID=").join('').split("BID=").join('').split("MAC=").join('').split("PRO=").join('').split("OSA=").join('').split("ODA=").join('').split("SA=").join('').split("DA=").join('').split("MET=").join('').split("HOST=").join('').split("UA=").join('').split("URI=").join('')

//         // //    console.log(record)
//         // })
//         data3.map(i => {
//             // console.log(i)
//             const seperator = i.split()
//             // const record = i.split('\n').join(',').split(' ').join(',').split("=").join(',').split(',')
//             // const record = i.split('\n').join(',').split(' ').join(',').split("TM=").join('').split("IF=").join('').split("OF=").join('').split("IFS=").join('').split("UID=").join('').split("BID=").join('').split("MAC=").join('').split("PRO=").join('').split("OSA=").join('').split("ODA=").join('').split("SA=").join('').split("DA=").join('').split("MET=").join('').split("HOST=").join('').split("UA=").join('').split("URI=").join('').split(',')
//             const record = i.split('\n').join(',').split(' ').join(',').split("TM=").join('').split("IF=").join('').split("OF=").join('').split("IFS=").join('').split("UID=").join('').split("BID=").join('').split("MAC=").join('').split("PRO=").join('').split("OSA=").join('').split("ODA=").join('').split("SA=").join('').split("DA=").join('').split("MET=").join('').split("HOST=").join('').split("UA=").join('').split("URI=").join('').split(',')

//             // console.log(record)
            
//             data4.push(record)
            
//         })

// });


// // WORKING CODE .. DONT TOUCH IT 
// // @ts-ignore
// let zipArrays = (keys, data4) => Object.fromEntries(keys.map((value, index) => [value, data4[index]]));

// // @ts-ignore
// const finalDataParse = await data4.map(i => {
//     // console.log(i[1])
//     let langKeys = zipArrays(keys, (i) );
//     finalData.push(langKeys)
   
    
// })

// //         MSISDN,USERNAME,MAC,SOURCEIP,STARTTIME,ENDTIME,STATUS,VLANID,VLANNAME
// // 96891467550,91467550,F8:84:F2:7A:77:B5,10.5.69.191,11-06-23 09:28:03,11-06-23 09:28:03,Start,600,Ministry of Health

// // MSISDN,USERNAME,MAC,SOURCEIP,STARTTIME,ENDTIME,STATUS,VLANID,VLANNAME
// // 96891467550,91467550,F8:84:F2:7A:77:B5,10.5.69.191,11-06-23 09:28:03,11-06-23 09:28:03,Start,600,Ministry of Health
// // 96896946957,96044003,70:18:8B:BC:4A:D1,10.5.94.1,11-06-23 09:27:45,11-06-23 09:27:45,Start,600,Ministry of Health
// // 96897620428,FKXE4815LKKIKS22SX8,4C:F2:02:CC:DF:6C,10.5.62.1,11-06-23 09:27:44,11-06-23 09:27:44,Start,545,Duqm Airport
// // 96896572175,CCFKX6V00KVYIPUVDCS5A,E6:1B:20:90:9E:44,10.5.32.78,11-06-23 09:27:41,11-06-23 09:27:41,Start,510,Muscat City Center


// // ********************** remove key + values from the object ****************************
// // let cvsExportData = []
// // const deleteObjects = async (finalData) => {

// //     await finalData.map(obj=> {
        
// //         delete obj.month;
// //         delete obj.date;
// //         delete obj.time;
// //         delete obj.device;
// //         delete obj.intercept;

        
// //         console.log(obj)
// //     })
// // }

// // deleteObjects(finalData)

// // console.log('Original Object:', finalData);
 
// // delete details.age;
 
// // console.log('Object after deleting age key:', details);
// // var setValue = finalData;
// // const dataRemoved = setValue.filter((el) => {
// //     console.log(el)
// //   return el.key !== "month";
// // });

// // console.log(dataRemoved)

// // The time and date fields are:

// //                     field          allowed values
// //                     -----          --------------
// //                     minute         0-59
// //                     hour           0-23
// //                     day of month   0-31
// //                     month          0-12 (or names, see below)
// //                     day of week    0-7 (0 or 7 is Sun, or use names)

//     //   EXAMPLE CRON FILE
//     //          # use /bin/sh to run commands, no matter what /etc/passwd says
//     //          SHELL=/bin/sh
//     //          # mail any output to `paul', no matter whose crontab this is
//     //          MAILTO=paul
//     //          #
//     //          # run five minutes after midnight, every day
//     //          5 0 * * *       $HOME/bin/daily.job >> $HOME/tmp/out 2>&1
//     //          # run at 2:15pm on the first of every month -- output mailed to paul
//     //          15 14 1 * *     $HOME/bin/monthly
//     //          # run at 10 pm on weekdays, annoy Joe
//     //          0 22 * * 1-5   mail -s "It's 10pm" joe%Joe,%%Where are your kids?%
//     //          23 0-23/2 * * * echo "run 23 minutes after midn, 2am, 4am ..., everyday"
//     //          5 4 * * sun     echo "run at 5 after 4 every sunday"

// const job = new CronJob(
// '1 * * * * *',
//     async function () {
//             // console.log('GETTING!');
//         //     const downloadExcel =  async (finalData) => {
//         //         const worksheet = await XLSX.utils.json_to_sheet(finalData);
//         //         const workbook = await XLSX.utils.book_new();
//         //         XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
//         //         let buffer = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });
//         //         XLSX.write(workbook, { bookType: "xlsx", type: "binary" });
//         //         let today = new Date();
//         //         XLSX.writeFile(workbook, `DataSheet.xlsx`);
//         //   };

//         //   downloadExcel(finalData)

//         const convertJsonToCsv = async (items:any) => {
//             const hdr = Object.keys(items[0]);

//             const hadrString = hdr.join(",");

//             // nned to handle null or undefined values here..
//             const replacer = (key:String, val:String) => val ?? '';

//             const rowItems = await items.map((row:any) => hdr.map((fieldNameVal) => JSON.stringify(row[fieldNameVal], replacer))
//                 .join(",")
//             );

//             // join hdr and body, and break into separate lines ..
//             const csvFile = [hadrString, ...rowItems].join('\r\n');

//             return csvFile;
//         };

//         //   const obj = [
//         //     { color: 'gray', maxSpeed: 230, age: 10 },
//         //     { color: 'blue', maxSpeed: 210, age: 8 },
//         //     { color: 'green', maxSpeed: 220, age: 7 },
//         //   ];
//         const csvFile = await convertJsonToCsv(finalData);

//         const saveData = async () => {
//             const now = moment().unix()
//             // await fs.writeFile(`data/logs-${now}.csv`, csvFile);



//             // fs.writeFile('data/users.csv', JSON.stringify(users, null, 4));
//         };
//         saveData();
//         // console.log(csvFile);

//         // console.log('RESPONSE', finalData[6]);
//     }, null, true, 'America/Los_Angeles');



// // console.log(finalData)
// // @ts-ignore
// // console.log(finalData)

// // ************ CSV EXPORT ***************************************

// // const handleDownloadReports = async () => {

// //     const url = await window.URL.createObjectURL(new Blob([finalData])) 
// //     const link = document.createElement('a')
// //     link.href = url
// //     const fileName = `downloaded Report ${moment(new Date()).format("DD MMM YY")}.csv`;
// //     link.setAttribute('download', fileName)
// //     document.body.appendChild(link)
// //     link.click()
// //     link.remove()
// // }

// // handleDownloadReports()

// // **************************** EXCEL EXPORT ****************************************************

// // const myData = [
// //       {
// //     month: 'Oct',
// //     date: '16',
// //     time: '15:09:34',
// //     device: 'SG-1',
// //     intercept: 'lawful_intercept:',
// //     TM: '0.0',
// //     IF: 'eth0.100',
// //     OF: 'eth1',
// //     IFS: 'eth0.100',
// //     UID: '372196',
// //     BID: '1',
// //     MAC: '96879512243',
// //     PRO: 'B2:EB:2E:7C:09:B2',
// //     OSA: '6',
// //     ODA: '10.128.85.251:52038',
// //     SA: '164.90.119.11:443',
// //     DA: '212.72.29.66:52038',
// //     MET: '164.90.119.11:443',
// //     HOST: 'OTHER',
// //     UA: 'sgp.imo.im',
// //     URI: ''
// //   },
// //   {
// //     month: 'Oct',
// //     date: '16',
// //     time: '15:09:35',
// //     device: 'SG-1',
// //     intercept: 'lawful_intercept:',
// //     TM: '0.0',
// //     IF: 'eth0.100',
// //     OF: 'eth1',
// //     IFS: 'eth0.100',
// //     UID: '372196',
// //     BID: '1',
// //     MAC: '96879512243',
// //     PRO: 'B2:EB:2E:7C:09:B2',
// //     OSA: '6',
// //     ODA: '10.128.85.251:52038',
// //     SA: '164.90.119.11:443',
// //     DA: '212.72.29.66:52038',
// //     MET: '164.90.119.11:443',
// //     HOST: 'OTHER',
// //     UA: 'sgp.imo.im',
// //     URI: ''
// //   },
// //   {
// //     month: 'Oct',
// //     date: '16',
// //     time: '15:09:36',
// //     device: 'SG-1',
// //     intercept: 'lawful_intercept:',
// //     TM: '0.0',
// //     IF: 'eth0.100',
// //     OF: 'eth1',
// //     IFS: 'eth0.100',
// //     UID: '372196',
// //     BID: '1',
// //     MAC: '96879512243',
// //     PRO: 'B2:EB:2E:7C:09:B2',
// //     OSA: '6',
// //     ODA: '10.128.85.251:52038',
// //     SA: '164.90.119.11:443',
// //     DA: '212.72.29.66:52038',
// //     MET: '164.90.119.11:443',
// //     HOST: 'OTHER',
// //     UA: 'sgp.imo.im',
// //     URI: ''
// //   },
// // ]

// // const dataExport =  () => {

// //     const fileName = 'download'
// //     // const exportType =  exportFromJSON.types.csv
// //     const exportType = 'txt'
    
// //     exportFromJSON({ myData, fileName, exportType })
// // }

// // dataExport()


// } catch (error) {
//     console.log(error)
// }


// const logs:Logs[] = finalData

// // console.log(users[1])
  
//    return (
//     <>
//     <h1>SYSLOG DATA!</h1>
   

    
//   <Table.Root>

//  <Table.Header>
//  <Table.Row>

//         <Table.ColumnHeaderCell>Month</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>Date</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>Time</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>Device</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>lawful_intercept</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>TM</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>IF</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>OF</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>IFS</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>UID</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>UID_Instance</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>BID</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>MAC</Table.ColumnHeaderCell> 
//         <Table.ColumnHeaderCell>PRO</Table.ColumnHeaderCell>
//         <Table.ColumnHeaderCell>OSA</Table.ColumnHeaderCell>
//         <Table.ColumnHeaderCell>ODA</Table.ColumnHeaderCell>
//         <Table.ColumnHeaderCell>SA</Table.ColumnHeaderCell>
//         <Table.ColumnHeaderCell>DA</Table.ColumnHeaderCell>
//         <Table.ColumnHeaderCell>MET</Table.ColumnHeaderCell>
//         <Table.ColumnHeaderCell>HOST</Table.ColumnHeaderCell>
//         <Table.ColumnHeaderCell>UA</Table.ColumnHeaderCell>
//         <Table.ColumnHeaderCell>URI</Table.ColumnHeaderCell>
//  </Table.Row>
        
      
//  </Table.Header>
//     <Table.Body>


//         {logs.map((log, index)  => 
//         <Table.Row key={index}>
        

//             <Table.RowHeaderCell>{log.month}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.date}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.time}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.device}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.intercept}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.TM}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.IF}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.OF}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.IFS}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.UID}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.UID_Instance}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.BID}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.MAC}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.PRO}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.OSA}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.ODA}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.SA}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.DA}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.MET}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.HOST}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.UA}</Table.RowHeaderCell>
//             <Table.RowHeaderCell>{log.URI}</Table.RowHeaderCell>
            
// </Table.Row>
//         )}
      
//     </Table.Body>
    
//     </Table.Root>

    
//     </>
//   )
// }

// export default SyslogPage
