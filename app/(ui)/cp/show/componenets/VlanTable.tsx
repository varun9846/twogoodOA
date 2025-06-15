//// @ts-nocheck
"use client";
import * as React from "react";
import { Icon } from "@iconify/react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

export default function VlanTable({ vlans }) {
  return (
    <TableContainer component={Paper}>
      <Table size="small" aria-label="a dense table">
        <TableHead>
          <TableRow>
            <TableCell>Vlan</TableCell>
            <TableCell align="right">Vlan Name</TableCell>
            <TableCell align="right">City</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {vlans &&
            vlans.length > 0 &&
            vlans.map((row) => (
              <TableRow
                key={row.vlan}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {row.vlan}
                </TableCell>
                <TableCell align="right">{row?.vlanName || ""}</TableCell>
                <TableCell align="right">{row?.city || ""}</TableCell>
              </TableRow>
            ))}
          {!vlans ||
            (vlans.length <= 0 && (
              <TableRow
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <p className="font-bold">Not Assigned to any Vlan</p>
                  <p className="font-thin text-sm flex flex-row items-center">
                    Visit Network <Icon icon="mdi:arrow-right" /> Vlan to assign
                  </p>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
