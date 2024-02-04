// @ts-nocheck
import { getServerSession } from 'next-auth'
import { authOptions } from './api/auth/[...nextauth]/route'
import axios from 'axios'
import { cookies } from 'next/headers'
import {Container, Flex, Box, Text} from '@radix-ui/themes'
import instance from '@/util/axiosInstance'
import DashboardComp from './components/dashboard/dashboardComp'


// ************************** REPORTS API ROUTES ****************************************
// SESSION USAGE
// `https://212.72.29.76:8443/apis/v2/sites/all/reports/sessionusage?&startDate=2023-10-15&endDate=2023-12-31`,
// DEVICE
// https://212.72.29.76:8443/apis/v2/sites/all/reports/device?&startDate=2023-10-15&endDate=2023-12-31
// BROWSER 
// https://212.72.29.76:8443/apis/v2/sites/all/reports/browser?&startDate=2023-10-15&endDate=2023-12-31
// OS
// https://212.72.29.76:8443/apis/v2/sites/all/reports/os?&startDate=2023-10-15&endDate=2023-12-31
// Topsite
// https://212.72.29.76:8443/apis/v2/sites/all/reports/topsite?&startDate=2023-10-15&endDate=2023-12-31
// Duration usage
// https://212.72.29.76:8443/apis/v2/sites/all/reports/durationusage?&startDate=2023-10-15&endDate=2023-12-31
// Session Summary
// https://212.72.29.76:8443/apis/v2/sites/all/reports/sessionsummary?&startDate=2023-10-15&endDate=2023-12-31
// Transaction Summary ------- 31Days only Maxiumum can be selected 
// https://212.72.29.76:8443/apis/v2/sites/all/reports/transactionsummary?&startDate=2023-10-15&endDate=2023-11-15
// Authentication Summary 
// https://212.72.29.76:8443/apis/v2/sites/all/reports/authenticationsummary?&startDate=2023-10-15&endDate=2023-11-15
export default async function Home() {

  const userSession = await getServerSession(authOptions)
  // console.log(userSession)

  interface Data {
    data: []
  }

  let aspToken
  let nextAuthToken
  let sessionUsage:any = []
  let deviceUsage:any = []
  let authenticationSummary:any = []
  let topSites:any = []
  const cookieStore = cookies()
  const APIToken = await cookieStore.get('access_token')
  const nextAuthTokenFull = await cookieStore.get('next-auth.session-token')

  nextAuthToken = nextAuthTokenFull?.value
  // console.log(`${APIToken?.value} ---- Got this from the local cookies by Dashboard`)
  // console.log(`NExt Auth Token ${tokenValue}`)

  try {

    const antlabsFetch = await instance
      .post(
        `${process.env.API_URL}/auth/token?orgId=${process.env.ASP_API_ORGID}&userId=${process.env.ASP_API_USERNAME}&password=${process.env.ASP_API_PASSWORD}`
      )
      .then((res) => {
        const { token, expires_in } = res.data;
        console.log(`${token} ------------ here is token from ASP at page.tsx at main`);
        aspToken = token;
        // expiresIn = expires_in;
      });

    // const response = await axios.get('http://localhost:3000/api/cron', {
    //   headers: {
    //     Authorization: `Bearer ${nextAuthToken}`
    //   },
    // }).then((res) => {
    //   aspToken = res.data.apiToken
    //   console.log(`${res.data.apiToken} ------ Dashbaord got this token from local backend api/cron route for ASP`)
    // })

    // https://212.72.29.76:8443/apis/v2/sites/all/reports/sessionusage?&startDate=2023-10-15&endDate=2023-12-31
    // console.log(`${response.data.apiToken} from AXIOS`)
    // console.log(result);
} catch (error) {
    console.log(error)
}

// SessionUsage api call .. 
  try {
    // const res = await fetch(`http://localhost:3000/api/cron`);

    if(aspToken) { 
      const antlabsSessionFetch = await instance
      .get(
        `https://212.72.29.76:8443/apis/v2/sites/all/reports/sessionusage?&startDate=2023-10-15&endDate=2023-12-31`,
        {
          headers: {
            Authorization: aspToken,
            "Content-Type": "application/json;charset=utf-8",
          },
        }
        )
        .then((res) => {
          sessionUsage = res.data.data.sessionusage
          
          
          // setData(res.data.data.session)
          // setCount(res.data.count)
          // console.log(
            //   `${res.data.count}` 
            // );
          });
          
          // const response = await axios.get('https://212.72.29.76:8443/apis/v2/sites/0c42a29e-80e5-4f3e-b723-163032207cb3/sessions', {
            //   headers: {
              //     Authorization: `Bearer ${tokenValue}`
              //   },
              // });
              
            }
              
            } catch (error) {
              console.log(error)
            }
            
            // DEVICE USAGE API CALL 
  try {

    if(aspToken) { 
    const antlabsSessionFetch = await instance
              .get(
                `https://212.72.29.76:8443/apis/v2/sites/all/reports/device?&startDate=2023-10-15&endDate=2023-12-31`,
                {
                  headers: {
                    Authorization: aspToken,
                    "Content-Type": "application/json;charset=utf-8",
                  },
                }
              )
              .then((res) => {
                // deviceUsage = res.data.data
                let recievedData = res.data.data.device.series[0]
                
                for (let key in recievedData) {
                  if (typeof recievedData[key] === "object") {
                  for (let nestedKey in recievedData[key]) {
                // console.log(`${recievedData[key][nestedKey]} ---- key nestedKey`);
              }
          } else {
              console.log(recievedData[key]);
      }
 }

//   for (let key in nestedObject) {
//    if (typeof nestedObject[key] === "object") {
//      for (let nestedKey in nestedObject[key]) {
//        console.log(nestedObject[key][nestedKey]);
//      }
//    } else {
//      console.log(nestedObject[key]);
//    }
//  }
 
                
                
                // console.log(`${recievedData} ---- Direct`)
                
                deviceUsage = res.data.data.device.series


//                 {
//     "resultCode": 0,
//     "result": "ok",
//     "data": {
//         "device": {
//             "series": [
//                 {
//                     "data": [
//                         {
//                             "y": 44,
//                             "name": "Android",
//                             "color": "#7BB4EC"
//                         },
//                         {
//                             "y": 6,
//                             "name": "PC",
//                             "color": "#DC7CEB"
//                         },
//                         {
//                             "y": 4,
//                             "name": "iPhone",
//                             "color": "#90EC7D"
//                         }
//                     ]
//                 }
//             ]
//         }
//     }
// }
                // console.log(`${res.data.data.device.series[0]}------------------ Device`)

              });    
            }
} catch (error) {
    console.log(error)
}
// Authentication summary
  try {

    if(aspToken) { 
      const antlabsSessionFetch = await instance
              .get(
                `https://212.72.29.76:8443/apis/v2/sites/all/reports/authenticationsummary?&startDate=2023-10-15&endDate=2023-11-15`,
                {
                  headers: {
                    Authorization: aspToken,
                    "Content-Type": "application/json;charset=utf-8",
                  },
                }
              )
              .then((res) => {
                authenticationSummary = res.data.data

              });    
            }
} catch (error) {
    console.log(error)
}

// ********************** TOP SITES *************************************************


  try {

    if(!aspToken) { 

      antlabsFetch()

    }
    if(aspToken) {
      const antlabsSessionFetch = await instance
              .get(
                `https://212.72.29.76:8443/apis/v2/sites/all/reports/topsite?&startDate=2023-10-1&endDate=2023-12-31`,
                {
                  headers: {
                    Authorization: aspToken,
                    "Content-Type": "application/json;charset=utf-8",
                  },
                }
              )
              .then((res) => {
                topSites = res.data.data.topsite

              });   
            } 
} catch (error) {
    console.log(error)
}



  return (
    <div>
      <Container>

      
      <DashboardComp userSession={userSession} session={sessionUsage} device={deviceUsage} topsites={topSites}/>
      </Container>

    

    </div>
  )
}
