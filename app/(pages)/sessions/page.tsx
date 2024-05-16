// // @ts-nocheck
// 'no cache'
// import React from 'react'
// import { cookies } from 'next/headers'
// import instance from '@/util/axiosInstance'
// import SessionComponent from '../../_unRouted/components/session/sessionComp';



// const SessionsPage = async () => {
//   // let tokenValue

//   // const cookieStore = cookies()
//   // const APIToken = cookieStore.get('access_token')
// //   const nextAuthTokenFull = await cookieStore.get('next-auth.session-token')

//     // tokenValue = APIToken?.value
//     // console.log(`${tokenValue} API TOKEN from SESSIONS PAGE`)
//   // console.log(`NExt Auth Token ${tokenValue}`)

//   // if (!tokenValue) {

//   //     const antlabsFetch = await instance
//   //     .post(
//   //         `https://212.72.29.76:8443/apis/v2/auth/token?orgId=Omantel&userId=apiadmin&password=Apiadmin123`
//   //         )
//   //         .then((res) => {
//   //             const { token, expires_in } = res.data;
//   //             tokenValue = token;
              
//   //           });
//   //       }
//   //  let data:any = []
//   //  let count = ''

// //   try {
// //     // const res = await fetch(`http://localhost:3000/api/cron`);

// //     const antlabsSessionFetch = await instance
// //               .get(
// //                 `https://212.72.29.76:8443/apis/v2/sites/0c42a29e-80e5-4f3e-b723-163032207cb3/sessions`,
// //                 {
// //                   headers: {
// //                     Authorization: tokenValue,
// //                     "Content-Type": "application/json;charset=utf-8",
// //                   },
// //                 }
// //               )
// //               .then((res) => {
// //                 console.log(res.data.count)
// //                 data = res.data.data.session
// //                 count = res.data.count
// //                 // setData(res.data.data.session)
// //                 // setCount(res.data.count)
// //                 console.log(
// //                   `${res.data.count}` 
// //                 );
// //               });

// //     // const response = await axios.get('https://212.72.29.76:8443/apis/v2/sites/0c42a29e-80e5-4f3e-b723-163032207cb3/sessions', {
// //     //   headers: {
// //     //     Authorization: `Bearer ${tokenValue}`
// //     //   },
// //     // });

// // } catch (error) {
// //     console.log(error)
// // }


// // let keys = [
// //      "siteToken","sessionId","localId","source","nasIpAddress","vlan","duration",'download',"upload","macAddress","ipAddress","userAgent","device","browser","os","terminateCause","sessionUpdatedDatetime","sessionStartDatetime","sessionStartDatetimeLocal","sessionStopDatetime",
// // ]


  
//    return (
//     <>
//     <SessionComponent 
//       // data={data} count={count}
//       // tokenValue={tokenValue}
//       />
//     </>
//   )
// }

// export default SessionsPage
