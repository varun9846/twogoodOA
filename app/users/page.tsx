"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "../components/Layouts/DefaultLayout";
import Breadcrumb from "../components/Breadcrumbs/Breadcrumb";

import { Icon } from '@iconify/react';

import { DataGrid, gridClasses, GridToolbar } from '@mui/x-data-grid';
import { Paper, Box, styled } from "@mui/material";

const StyledGridOverlay = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100%',
  '& .ant-empty-img-1': {
    fill: theme.palette.mode === 'light' ? '#aeb8c2' : '#262626',
  },
  '& .ant-empty-img-2': {
    fill: theme.palette.mode === 'light' ? '#f5f5f7' : '#595959',
  },
  '& .ant-empty-img-3': {
    fill: theme.palette.mode === 'light' ? '#dce0e6' : '#434343',
  },
  '& .ant-empty-img-4': {
    fill: theme.palette.mode === 'light' ? '#fff' : '#1c1c1c',
  },
  '& .ant-empty-img-5': {
    fillOpacity: theme.palette.mode === 'light' ? '0.8' : '0.08',
    fill: theme.palette.mode === 'light' ? '#f5f5f5' : '#fff',
  },
}));

function CustomNoRowsOverlay() {
  return (
    <StyledGridOverlay>
      <svg
        style={{ flexShrink: 0 }}
        width="240"
        height="200"
        viewBox="0 0 184 152"
        aria-hidden
        focusable="false"
      >
        <g fill="none" fillRule="evenodd">
          <g transform="translate(24 31.67)">
            <ellipse
              className="ant-empty-img-5"
              cx="67.797"
              cy="106.89"
              rx="67.797"
              ry="12.668"
            />
            <path
              className="ant-empty-img-1"
              d="M122.034 69.674L98.109 40.229c-1.148-1.386-2.826-2.225-4.593-2.225h-51.44c-1.766 0-3.444.839-4.592 2.225L13.56 69.674v15.383h108.475V69.674z"
            />
            <path
              className="ant-empty-img-2"
              d="M33.83 0h67.933a4 4 0 0 1 4 4v93.344a4 4 0 0 1-4 4H33.83a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z"
            />
            <path
              className="ant-empty-img-3"
              d="M42.678 9.953h50.237a2 2 0 0 1 2 2V36.91a2 2 0 0 1-2 2H42.678a2 2 0 0 1-2-2V11.953a2 2 0 0 1 2-2zM42.94 49.767h49.713a2.262 2.262 0 1 1 0 4.524H42.94a2.262 2.262 0 0 1 0-4.524zM42.94 61.53h49.713a2.262 2.262 0 1 1 0 4.525H42.94a2.262 2.262 0 0 1 0-4.525zM121.813 105.032c-.775 3.071-3.497 5.36-6.735 5.36H20.515c-3.238 0-5.96-2.29-6.734-5.36a7.309 7.309 0 0 1-.222-1.79V69.675h26.318c2.907 0 5.25 2.448 5.25 5.42v.04c0 2.971 2.37 5.37 5.277 5.37h34.785c2.907 0 5.277-2.421 5.277-5.393V75.1c0-2.972 2.343-5.426 5.25-5.426h26.318v33.569c0 .617-.077 1.216-.221 1.789z"
            />
          </g>
          <path
            className="ant-empty-img-3"
            d="M149.121 33.292l-6.83 2.65a1 1 0 0 1-1.317-1.23l1.937-6.207c-2.589-2.944-4.109-6.534-4.109-10.408C138.802 8.102 148.92 0 161.402 0 173.881 0 184 8.102 184 18.097c0 9.995-10.118 18.097-22.599 18.097-4.528 0-8.744-1.066-12.28-2.902z"
          />
          <g className="ant-empty-img-4" transform="translate(149.65 15.383)">
            <ellipse cx="20.654" cy="3.167" rx="2.849" ry="2.815" />
            <path d="M5.698 5.63H0L2.898.704zM9.259.704h4.985V5.63H9.259z" />
          </g>
        </g>
      </svg>
      <Box sx={{ mt: 1 }}>No Rows</Box>
    </StyledGridOverlay>
  );
}


const ActionComp = () => {
  return (
    <div className="flex flex-1 flex-row justify-center items-center h-full" >
      <div>
        <Icon icon="ic:baseline-edit-note" width={20} className="text-graydark hover:text-orange-500 dark:text-white cursor-pointer" />
      </div>
      <div>
        <Icon icon="ic:baseline-delete" width={20} className="text-graydark hover:text-orange-500 cursor-pointer" />
      </div>
    </div>
  )
}

const rows = [
  { id: 1, col1: 'Hello', col2: 'World' },
  { id: 2, col1: 'DataGridPro', col2: 'is Awesome' },
  { id: 3, col1: 'MUI', col2: 'is Amazing' },
];

const columns = [
  { field: 'col1', headerName: 'Column 1', width: 150 },
  { field: 'col2', headerName: 'Column 2', width: 150 },
];



export default function Plans() {
  
  return (
    <>
      <DefaultLayout>

        <div className="px-2" >
          <Breadcrumb pageName="Users" />
          <div className="flex flex-row items-center justify-between pb-3" >
            <div>
              <h1 className="text-title-md" > Users </h1>
            </div>
            <div>
              <button className="bg-blue-600 hover:bg-blue-900 text-sm text-white rounded-md px-3 py-1" > Add New +  </button>
            </div>
          </div>
        </div>

        <div className="px-2" >
          <Paper elevation={1}>
            <DataGrid 
              autoHeight
              slots={{ 
                noRowsOverlay: CustomNoRowsOverlay,
                toolbar: GridToolbar
              }}
              rows={rows} columns={columns} 
              autosizeOptions={{ includeOutliers: true }}
              getRowHeight={() => 'auto'}
              sx={{
                [`& .${gridClasses.cell}`]: {
                  py: 0.5,
                },
                '--DataGrid-overlayHeight': '300px' 
              }}
              density={"compact"}
            />
          </Paper>
        </div>

      </DefaultLayout>
    </>
  )
}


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
// import useUsers from "../hooks/useUsers";

// const UsersPage = () => {
//   const pageSize = 20;
//   const [page, setPage] = useState(1);

//   // Users hook React Query imported below

//   const {
//     data,
//     error,

//     isLoading,
//   } = useUsers({ page, pageSize });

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
//               <Link href="/users/new">Add User</Link>
//             </Button>
//             <Button size="2" variant="soft">
//               <Link href="/users/search">Search User</Link>
//             </Button>
//           </Box>
//         </Flex>
//         <h1 className="mb-5 font-normal">All Users</h1>
//         <ScrollArea type="always" scrollbars="both" style={{ height: 900 }}>
//           <Table.Root>
//             <Table.Header>
//               <Table.Row>
//                 <Table.ColumnHeaderCell>Name</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Role</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>Organization</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>CreatedAt</Table.ColumnHeaderCell>
//                 <Table.ColumnHeaderCell>UpdatedAt</Table.ColumnHeaderCell>
//               </Table.Row>
//             </Table.Header>
//             <Table.Body>
//               {data?.map((user, index) => (
//                 <Table.Row key={index}>
//                   <Table.RowHeaderCell>{user.name}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.email}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.role}</Table.RowHeaderCell>
//                   <Table.RowHeaderCell>
//                     {user.isActive ? "Active" : "inActive"}
//                   </Table.RowHeaderCell>
//                   <Table.RowHeaderCell>{user.organization}</Table.RowHeaderCell>

//                   <Table.RowHeaderCell>
//                     {moment(
//                       user.createdAt,
//                       moment.HTML5_FMT.DATETIME_LOCAL_MS
//                     ).format("YYYY-MM-DD HH:mm:ss")}
//                     {/* {moment(user.createdAt)
//                       .format()} */}
//                   </Table.RowHeaderCell>

//                   <Table.RowHeaderCell>
//                     {moment(
//                       user.updatedAt,
//                       moment.HTML5_FMT.DATETIME_LOCAL_MS
//                     ).format("YYYY-MM-DD HH:mm:ss")}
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

// export default UsersPage;
