// "use client";
// import React, { useState } from "react";
// import moment, { MomentInput } from "moment";
// import {
//   Box,
//   Button,
//   Container,
//   Flex,
//   Link,
//   ScrollArea,
//   Table,
// } from "@radix-ui/themes";
// import useVlans from "../../_unRouted/hooks/useVlans";

// const VlanPage = () => {
//   const pageSize = 20;
//   const [page, setPage] = useState(1);

//   // Users hook React Query imported below

//   const { data, error, isLoading } = useVlans({ page, pageSize, vlanId: "", vlanName: "" });

//   // console.log(users);

//   if (error) return <p>{error.message}</p>;

//   return (
//     <>
//       <Container>
//         {/* <Flex align="center" gap="3" mb="5">
//   <Button variant="classic"><Link href='/users/new'>Add User</Link></Button>
  
// </Flex> */}

//         <Flex justify="between">
//           <Box mb="5">
//             <Button variant="soft" size="2" mr="5">
//               <Link href="/vlans/new">Add Vlan</Link>
//             </Button>
//             <Button size="2" variant="soft">
//               <Link href="/vlans/search">Search Vlan</Link>
//             </Button>
//           </Box>
//         </Flex>
//         <h1 className="mb-5 font-normal">All Vlans</h1>
//         <ScrollArea type="always" scrollbars="both" style={{ height: 900 }}>
//           <Table.Root>
//             <Table.Header>
//               <Table.Row>
//                 <Table.ColumnHeaderCell>Vlan Name</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Vlan Id</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Description</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>CreatedAt</Table.ColumnHeaderCell>
//               </Table.Row>
//             </Table.Header>
//             <Table.Body>
//               {data?.map((vlan, index) => (
//                 <Table.Row key={index}>
//                   <Table.RowHeaderCell>{vlan.vlanName}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{vlan.vlanId}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{vlan.description}</Table.RowHeaderCell>

//                   <Table.RowHeaderCell>
//                     {moment(
//                       vlan.createdAt,
//                       moment.HTML5_FMT.DATETIME_LOCAL_MS
//                     ).format("YYYY-MM-DD HH:mm:ss")}
//                     {/* {moment(user.createdAt)
//                       .format()} */}
//                   </Table.RowHeaderCell>
//                 </Table.Row>
//               ))}
//             </Table.Body>
//           </Table.Root>
//         </ScrollArea>
//       </Container>
//     </>
//   );
// };

// export default VlanPage;
