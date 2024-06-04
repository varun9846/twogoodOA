"use client";
import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { Icon } from '@iconify/react';
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef } from "@mui/x-data-grid/models/colDef/gridColDef"
import { UserModel } from "@/app/core/models";
import { useSession } from "next-auth/react";
import { userQueryAll } from "@/app/(ui)/_api/users";
import { Drawer } from "@mui/material";
import Form from "./form/form";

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

const columns: GridColDef[] = [
  { 
    field: 'name', 
    headerName: 'Name', 
    width: 150
  },
  { 
    field: 'email', 
    headerName: 'Email', 
    width: 150 
  },
  { 
    field: 'role', 
    headerName: 'Role', 
    width: 150 
  },
  { 
    field: 'organization', 
    headerName: 'Organization', 
    width: 150 
  }
];

export default function page() {
  
  const session = useSession();
  
  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    total: 100,
    page: 0,
    pageSize: 10,
    keyword: "",
    isForm: false
  });

  const setIsForm = (f) => {
    setPageState(old => ({ 
      ...old, 
      isForm: f
    }));
  };

  useEffect(() => {
    loadData();
  }, [pageState.page, pageState.pageSize, pageState.keyword]);
  const loadData = async (req = pageState) => {
    setPageState(old => ({ 
      ...old, 
      isLoading: true 
    }))
    let data = await userQueryAll(req);
    if (data && data.list && data.total) {
      setPageState(old => ({ 
        ...old, 
        isLoading: false,
        data: data.list,
        total: data.total
      }));
    } else {
      setPageState(old => ({ 
        ...old, 
        isLoading: false
      }));
    }
  }

  return (
    <>
      <DefaultLayout>
        <div className="px-2" >
          <Breadcrumb pageName="Users" />
          <div className="flex flex-row items-center justify-between pb-3" >
            <div>
              <h1 className="text-title-lg font-bold" > Users </h1>
            </div>
            <div>
              <button 
                className="bg-blue-600 hover:bg-blue-900 text-sm text-white rounded-md px-3 py-1" 
                onClick={() => { setIsForm(true); }}
              > Add New +  </button>
            </div>
          </div>
        </div>
        <div className="px-2" >
          <DataTable
            columns={columns}
            isPagination={true}
            {...pageState}
            onChange={e => {
              setPageState(old => ({ 
                ...old,
                ...e
              }))
            }}
          />
        </div>

        <Drawer 
          anchor="right" 
          open={pageState.isForm} 
          onClose={() => setIsForm(false)}
        >
          <Form />
        </Drawer>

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