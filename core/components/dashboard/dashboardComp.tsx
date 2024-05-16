// @ts-nocheck
'use client'
import React from 'react'
import Chart from './chartDemography'
import DeviceCard from './deviceCard'
import TopSitesComp from './topSitesComp';
import { Box, Container, Flex, Grid, Text } from '@radix-ui/themes';

interface Props {
    session: [];
    device: []
    topsites: []
}
// ({session: {user, datausage}}, {user: any}: Props)
const DashboardComp = ({userSession, session, device, topsites}, {session: any}: Props) => {
  return (
    <Container>
      {/* <Grid columns="3" gap="3" width="auto"> */}
      
<Flex gap="3">
      <Box >

      <Text style={{textTransform: 'capitalize', fontSize: '20px'}}>{`Hi, ${userSession?.user?.name}`}</Text>
      </Box>
      </Flex>
      <Box mb='5'>

      <Text>{`Dashboard is currently Underconstruction ...`}</Text>
      </Box>

<Flex gap="3" direction='row'>
  <Box >
    
      <TopSitesComp topsites={topsites}/>
  </Box>
  {/* <Box width="9" height="9">
      <Chart session={session}/>
    
  </Box> */}
  {/* <Box width="9" height="9">
    
      { device &&  <DeviceCard device={device} /> }
  </Box> */}
 
</Flex>
      {/* </Grid> */}
    </Container>
  
  )
}

export default DashboardComp
