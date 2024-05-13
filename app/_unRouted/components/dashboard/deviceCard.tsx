'use client'
import { Avatar, Box, Card, Container, Flex, Text, } from '@radix-ui/themes'
import React, { useEffect, useState } from 'react'

interface Props {
    device: []
}

interface Devices {
    name: string;
    color: string
    y: number
}
let deviceData:any = []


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

const DeviceCard = ({device}, {device: any}: Props) => {
    // console.log(`${device[0]} ---- Device data from deviceCard`)
    // const [data, setData] = useState()
    // deviceData = device[0]?.data
    
    useEffect(()  =>  {
        // setData(device[0].data)
        console.log(`${device} ---- console log from useEffect`)
        
        if(device) {
            device.slice(0, 1).map((i) => {
                i.data.map((e) => {
                    deviceData.push(e)

                })

                })
            }


            
        }, [device])
        
        // let double = x => x * 1;
        // let doubledArray = deviceData.map( subarray => subarray.map( i ));
        //     console.log(doubledArray)

        console.log(deviceData)

return (
 <Container>

    <Flex gap="3" direction="row">
        
    <Text>I am Device Data</Text>
    {deviceData?.map((i, index) => { 
        <Text>{i.name}</Text>
          
                // <Card size="3" style={{ width: 500 }} key={index}>
                //     <Flex gap="4" align="center">
                //     <Avatar size="5" radius="full" fallback={i.name} color={i.color} />
                //     <Box>
                //         <Text as="div" size="4" weight="bold">
                //             Count
                //         </Text>
                //     <Text as="div" size="4" color="gray">
                //     {i.y}
                //     </Text>
                //     </Box>
                //     </Flex>
                // </Card>
         
            
    })} 

    </Flex>
     </Container>
  )
}

export default DeviceCard
