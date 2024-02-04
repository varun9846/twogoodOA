"use client";
import React, { useState } from "react";
import moment, { MomentInput } from "moment";
import {
  Box,
  Button,
  Container,
  Flex,
  Link,
  ScrollArea,
  Table,
} from "@radix-ui/themes";
import useUsers from "../hooks/useUsers";

const UsersPage = () => {
  const pageSize = 20;
  const [page, setPage] = useState(1);

  // Users hook React Query imported below

  const {
    data,
    error,

    isLoading,
  } = useUsers({ page, pageSize });

  // console.log(users);

  if (error) return <p>{error.message}</p>;

  return (
    <>
      <Container>
        {/* <Flex align="center" gap="3" mb="5">
  <Button variant="classic"><Link href='/users/new'>Add User</Link></Button>
  
</Flex> */}

        <Flex justify="between">
          <Box mb="5">
            <Button variant="soft" size="2" mr="5">
              <Link href="/users/new">Add User</Link>
            </Button>
            <Button size="2" variant="soft">
              <Link href="/users/search">Search User</Link>
            </Button>
          </Box>
        </Flex>
        <h1 className="mb-5 font-normal">All Users</h1>
        <ScrollArea type="always" scrollbars="both" style={{ height: 900 }}>
          <Table.Root>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell>Name</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Role</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Organization</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>CreatedAt</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>UpdatedAt</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {data?.map((user, index) => (
                <Table.Row key={index}>
                  <Table.RowHeaderCell>{user.name}</Table.RowHeaderCell>
                  <Table.RowHeaderCell>{user.email}</Table.RowHeaderCell>
                  <Table.RowHeaderCell>{user.role}</Table.RowHeaderCell>
                  <Table.RowHeaderCell>
                    {user.isActive ? "Active" : "inActive"}
                  </Table.RowHeaderCell>
                  <Table.RowHeaderCell>{user.organization}</Table.RowHeaderCell>

                  <Table.RowHeaderCell>
                    {moment(
                      user.createdAt,
                      moment.HTML5_FMT.DATETIME_LOCAL_MS
                    ).format("YYYY-MM-DD HH:mm:ss")}
                    {/* {moment(user.createdAt)
                      .format()} */}
                  </Table.RowHeaderCell>

                  <Table.RowHeaderCell>
                    {moment(
                      user.updatedAt,
                      moment.HTML5_FMT.DATETIME_LOCAL_MS
                    ).format("YYYY-MM-DD HH:mm:ss")}
                  </Table.RowHeaderCell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </ScrollArea>
      </Container>
    </>
  );
};

export default UsersPage;
