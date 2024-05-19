// import { Container, ScrollArea, Table } from "@radix-ui/themes";
// import moment from "moment";
// import useSgAccount from "../../../hooks/useSgAccount";

// const AccountsPage = async () => {
//   const {
//     data,
//     error,

//     isLoading,
//   } = useSgAccount();

//   // console.log(accounts);
//   let data2: any = [];
//   let data3: any = [];
//   let data4: any = [];
//   let data5: any = [];
//   const finalData: any = [];

//   let keys = [
//     "Name",
//     "type",
//     "creator",
//     "userid",
//     "code",
//     "description",
//     "enable",
//     "valid_from",
//     "valid_until",
//     "login_limit",
//     "login_max",
//     "login_count",
//     "sharing_max",
//     "plan_display_name",
//     "create_time",
//     "update_time",
//     "accounting",
//     "billing_ID",
//     "dev_restrict",
//     "restrict_mac",
//     "plan_name",
//     "dyn_vlan",
//   ];

//   interface User {
//     Name: string;
//     type: string;
//     creator: string;
//     userid: string;
//     code: string;
//     description: string;
//     enable: string;
//     valid_from: number;
//     valid_until: number;
//     login_limit: number;
//     login_max: string;
//     login_count: string;
//     sharing_max: string;
//     plan_display_name: string;
//     create_time: string;
//     update_time: string;
//     accounting: string;
//     billing_ID: string;
//     dev_restrict: string;
//     restrict_mac: string;
//     plan_name: string;
//     dyn_vlan: string;
//   }

//   // ******************  RESULT for single Record, things do not look good. *****************************
//   // header =  type|creator|userid|code|description|enable|valid_from|valid_until|login_limit|login_max|login_count
//   // |sharing_max|plan_display_name|create_time|update_time|accounting|billing_ID|dev_restrict|restrict_mac|plan_name
//   // |dyn_vlan

//   // record_284 = code|login_page_1|z8q44|z8q44|628158737085|OTP|yes|1695007288|1695021688|off|0|0|1|Throttled
//   // |2023-09-18 07:21:28|2023-09-18 07:21:28|unlimited||off||Throttled|
//   // {
//   //   Name: 'record_1 ',
//   //   type: ' code',
//   //   creator: 'login_page_1',
//   //   userid: '794592',
//   //   code: '794592',
//   //   description: '96877022781',
//   //   enable: 'OTP',
//   //   valid_from: 'yes',
//   //   valid_until: '1697278546',
//   //   login_limit: '1697292946',
//   //   login_max: 'off',
//   //   login_count: '0',
//   //   sharing_max: '0',
//   //   plan_display_name: '1',
//   //   create_time: 'Omantel',
//   //   update_time: '2023-10-14 14:15:46',
//   //   accounting: '2023-10-14 14:15:46',
//   //   billing_ID: 'fixed_duration',
//   //   dev_restrict: '96877022781',
//   //   restrict_mac: 'off',
//   //   plan_name: '',
//   //   dyn_vlan: 'Omantel'
//   // }

//   // op = account_get_all
//   // version = 1.5.0
//   // result = ok
//   // resultcode = 0
//   // count = 284

//   try {
//     const res = await fetch(
//       `https://ezxcess.antlabs.com/api/?op=account_get_all&api_password=${process.env.ANTLABS_URL_CREDS}`,
//       { cache: "no-store" }
//     );

//     const result = await res.text();
//     // console.log(result)
//     // const parsedData = await JSON.parse(result)
//     // var result1 = Object.entries(result);

//     // console.log(result);
//     let data = [];

//     let splice_it = result
//       .split("\n")
//       .join(",")
//       .split("record_*")
//       .join(",")
//       .split(",");
//     // let splice_it = result.split('\n').join(',')
//     // let splice_it = result.split('=').join(',').split('|').join(',').split(',')
//     const addArray = data.push(splice_it);
//     // console.log(data)
//     // @ts-ignore
//     const mapIt = await data.map((obj) => {
//       // console.log(obj[7])
//       obj.map((i) => {
//         data2.push(i);
//       });
//       // @ts-ignore
//       data2.map((i) => {
//         // console.log( i)
//         data3.push(i);
//       });
//       // @ts-ignore
//       data3.map((i) => {
//         const records = i
//           .split("\n")
//           .join(",")
//           .split("|")
//           .join(",")
//           .split("=")
//           .join(",")
//           .split(",")
//           .join(",")
//           .split("yes")
//           .join("")
//           .split(",");
//         data4.push(records);

//         //    console.log(records)
//       });
//       // @ts-ignore
//       data4.map((obj) => {
//         // const singleObj = obj.toString()
//         // console.log(JSON.stringify(obj))
//         // const obj1 = Object.assign({}, obj)
//         // data5.push(JSON.stringify(obj))
//         data5.push(obj);

//         // console.log("hello",obj[0])
//       });
//       //    console.log(data5)

//       //    const output = data5.map(function(obj,index){
//       //     let myobj = {};
//       //     myobj[keys[index]] = obj;
//       //     return console.log(myobj);
//     });
//     // const obj2 = Object.assign({}, data5);
//     // console.log(obj2[6])

//     // const array2 = data5.forEach((element, index) => {
//     //     obj2[index] = element;
//     // })
//     // console.log(obj2[6])
//     // data2.push(obj)

//     // console.log(data5[6].toString(' '))
//     // })

//     // data5.map(i => {
//     //     let object22 = i
//     //     console.log(i)
//     // })
//     // for (i = 0; i < data5.length; i++) {
//     //     currentKey = keys[i];
//     //     currentVal = data5[i];
//     //     result1[currentKey] = currentVal;
//     // }
//     // console.log(currentVal, currentKey)

//     // const keyValueFunc = () => {
//     //     data5.forEach(obj => {
//     //         console.log(obj)

//     //     })
//     // }

//     // keyValueFunc()
//     // console.log(data2[6])
//     // let dataArray = []

//     // const mapitAgain = data2.map(obj => {
//     //     dataArray.push({
//     //         obj})
//     // })

//     // console.log(data3[6]);
//     // console.log(parsedData)
//     // WORKING CODE .. DONT TOUCH IT

//     // @ts-ignore
//     let zipArrays = (keys, data5) =>
//       Object.fromEntries(
//         keys.map((value: any, index: any) => [value, data5[index]])
//       );

//     // @ts-ignore
//     data5.map((i) => {
//       let langKeys = zipArrays(keys, i);
//       finalData.push(langKeys);
//       // console.log(langKeys);
//     });
//     // @ts-ignore
//     console.log(finalData[7]);
//   } catch (error) {
//     console.log(error);
//   }

//   const users: User[] = finalData;

//   // console.log(users[1])

//   return (
//     <>
//       <Container>
//         <h1>Current Users</h1>

//         {users.map((user, index) => (
//           <h2 key={index}>
//             {index === 4 ? "Currently logged in Users:" : ""}
//             {index === 4 ? user.type : ""}
//           </h2>
//         ))}
//         <ScrollArea type="always" scrollbars="both" style={{ height: 900 }}>
//           <Table.Root>
//             <Table.Header>
//               <Table.Row>
//                 <Table.ColumnHeaderCell>Name</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Type</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Creator</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Userid</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Code</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Description</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Enable</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Valid_from</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Valid_until</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Login_limit</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Login_max</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Login_count</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Sharing_max</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Plan</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Create_time</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Update_time</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Accounting</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Billing_ID</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Dev_restrict</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Restrict_mac</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Plan</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Dyn_vlan</Table.ColumnHeaderCell>
//               </Table.Row>
//             </Table.Header>
//             <Table.Body>
//               {users.slice(6).map((user, index) => (
//                 <Table.Row key={index}>
//                   <Table.RowHeaderCell>{user.Name}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.type}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.creator}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.userid}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.code}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.description}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.enable}</Table.RowHeaderCell>

//                   <Table.RowHeaderCell>
//                     {moment
//                       .unix(user.valid_from)
//                       .format("DD/MM/YYYY, h:mm:ss a")}
//                   </Table.RowHeaderCell>

//                   <Table.RowHeaderCell>
//                     {moment
//                       .unix(user.valid_until)
//                       .format("DD/MM/YYYY, h:mm:ss a")}
//                   </Table.RowHeaderCell>
//                   <Table.RowHeaderCell>
//                     {moment
//                       .unix(user.login_limit)
//                       .format("DD/MM/YYYY, h:mm:ss a")}
//                   </Table.RowHeaderCell>

//                   <Table.RowHeaderCell>{user.login_max}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.login_count}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.sharing_max}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>
//                     {user.plan_display_name}
//                   </Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.create_time}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.update_time}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.accounting}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.billing_ID}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.dev_restrict}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.restrict_mac}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.plan_name}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.dyn_vlan}</Table.RowHeaderCell>
//                 </Table.Row>
//               ))}
//             </Table.Body>
//           </Table.Root>
//         </ScrollArea>
//       </Container>
//     </>
//   );
// };

// export default AccountsPage;
