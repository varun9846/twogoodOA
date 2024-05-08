"use client";
import React, { useEffect, useState } from "react";
import DefaultLayout from "../components/Layouts/DefaultLayout";
import Breadcrumb from "../components/Breadcrumbs/Breadcrumb";

import { AgGridReact } from 'ag-grid-react'; // AG Grid Component
import "./../css/ag-grid-theme-small-light.css";

import { Icon } from '@iconify/react';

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

export default function Plans() {
  
  const [rowData, setRowData] = useState([
    {
      "id": 1,
      "name": "Salman",
      "email": "salman@simpra.om",
      "role": "user",
      "isActive": true,
      "organization": "",
      "createdAt": "2024-05-07T11:26:54.291Z",
      "updatedAt": "2024-05-07T11:26:54.291Z"
    }
  ]);

  // Column Definitions: Defines the columns to be displayed.
  const [colDefs, setColDefs] = useState<any>([
    { field: "id", headerName: "Id", flex: 0.5 },
    { field: "name", headerName: "Name", flex: 0.8 },
    { field: "email", headerName: "Email", flex: 0.8 },
    { field: "role", headerName: "Role", flex: 0.7 },
    { field: "isActive", headerName: "Enabled", flex: 0.5 },
    { field: "organization", headerName: "Organization", flex: 0.7 },
    { field: "createdAt", headerName: "Created", flex: 0.5 },
    { field: "updatedAt", headerName: "Updated", flex: 0.5 },
    { 
      field: "action",
      headerName: "Action",
      cellRenderer: ActionComp,
      flex: 0.5
    }
  ]);

  return (
    <>
      <DefaultLayout>
        <Breadcrumb pageName="Users" />
        
        <div className="drawer drawer-end">
          <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
          <div className="drawer-content">
            {/* Page content here */}
            <label htmlFor="my-drawer-4" className="drawer-button btn btn-primary">Open drawer</label>
          </div> 
          <div className="drawer-side">
            <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
            <ul className="menu p-4 w-80 min-h-full bg-base-200 text-base-content">
              {/* Sidebar content here */}
              <li><a>Sidebar Item 1</a></li>
              <li><a>Sidebar Item 2</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-1 pb-5 justify-end pr-4">
          <div className="flex" >
            <button className="bg-green-600 text-white px-4 py-1 rounded-lg" > Create </button>
          </div>
        </div>

        <div
          className="ag-theme-custom" // applying the grid theme
          style={{ height: 500 }} // the grid will fill the size of the parent container
        >
          <AgGridReact
              rowData={rowData}
              columnDefs={colDefs}
          />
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
