
'use client'
import React, { useState } from 'react'


import moment from 'moment';
import { Box, Container, Flex, ScrollArea, Table, Text } from "@radix-ui/themes";

// {
//     "resultCode": 0,
//     "result": "ok",
//     "data": {
//         "topsite": [
//             {
//                 "website": "bstream.kzhi.tech",
//                 "totalvisit": 217860
//             },
//             {
//                 "website": "http-dns.imoim.net",
//                 "totalvisit": 97008
//             },

interface Props {
    topsites: [];
    
}
interface Sites {
    website: string,
    totalvisit: number;
   
    
}

const TopSitesComp =  ({topsites}: Props ) => {

const topSites: Sites[] = topsites
  
   return (
    <>
    <Container >

              <Flex  justify="between">
<Box >
    <Text>Top Sites</Text>
    
</Box>
</Flex>
        

        
          
        
        <ScrollArea type="always" scrollbars="both" 
        style={{ height: 500, width: 900 }}
        >
          <Table.Root>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell>Website</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Total Hits</Table.ColumnHeaderCell>
                
                
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {topSites.map((session, index) => (
                <Table.Row key={index}>
            <Table.RowHeaderCell>{session.website}</Table.RowHeaderCell>
            <Table.RowHeaderCell>{session.totalvisit}</Table.RowHeaderCell>
           
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </ScrollArea>
      </Container>

  

    
    </>
  )
}

export default TopSitesComp

