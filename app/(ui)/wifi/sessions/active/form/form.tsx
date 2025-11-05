"use client";
import React, { useState } from "react";
import { Box, LinearProgress, Paper, Typography } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { logoutSession } from "@/app/(ui)/_api/sessions";
import { calculatePercentage } from "@/app/core/utils/utils";

const Form = ({ selectedRows, vlanDetails, onCancel }) => {
  const [rows, setRows] = useState(
    selectedRows.map((row) => ({ ...row, status: "Pending" }))
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [isProcessed, setIsProcessed] = useState(false);
  const [progress, setProgress] = React.useState({
    progress: 0,
    buffer: 0,
  });
  const [processedRows, setProcessedRows] = React.useState({
    success: 0,
    processed: 0,
  });

  const handleStartLogout = async () => {
    if (rows.length === 0) {
      return;
    }

    setIsProcessing(true);
    setProcessedRows({
      success: 0,
      processed: 0,
    });
    setProgress({
      progress: 0,
      buffer: 0,
    });

    let totalProcessedRows = 0;
    let totalSuccessRows = 0;
    for (let i = 0; i < rows.length; i++) {
      const session = rows[i];

      updateStatus(session.userid, "Processing");

      try {
        const vlanId = vlanDetails.id ? vlanDetails.id : null;
        const res = await logoutSession(session.client_mac, vlanId);

        totalProcessedRows++;

        if (res && res.result == "ok") {
          totalSuccessRows++;
          updateStatus(session.userid, "Success");
        } else {
          updateStatus(session.userid, "Fail");
        }

        progressBarHandler(totalProcessedRows, totalSuccessRows, rows.length);
      } catch (err) {
        updateStatus(session.userid, "Fail");
      }

      // Wait a small delay between requests
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    setIsProcessing(false);
    setIsProcessed(true);
  };

  const progressBarHandler = (processed, success, total) => {
    const progress = calculatePercentage(success, total);
    const buffer = calculatePercentage(processed, total);
    setProgress({
      progress: progress,
      buffer: buffer,
    });
  };

  const updateStatus = (userid, newStatus) => {
    setRows((prev) =>
      prev.map((row) =>
        row.userid === userid ? { ...row, status: newStatus } : row
      )
    );
  };

  const columns: GridColDef[] = [
    {
      field: "Sr",
      headerName: "#",
      width: 60,
      renderCell: (params: GridRenderCellParams) => {
        return params.api.getAllRowIds().indexOf(params.id) + 1;
      },
    },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: (params: GridRenderCellParams) => {
        const status = params.row.status || "Pending";
        let color = "default";

        switch (status.toLowerCase()) {
          case "pending":
            color = "orange";
            break;
          case "processing":
            color = "blue";
            break;
          case "success":
            color = "green";
            break;
          case "fail":
            color = "red";
            break;
          default:
            color = "gray";
        }

        return (
          <span
            style={{ color, fontWeight: "bold", textTransform: "capitalize" }}
          >
            {status}
          </span>
        );
      },
    },
    {
      field: "logged_in",
      headerName: "Logged IN",
      width: 160,
    },
    {
      field: "userid",
      headerName: "User ID",
      width: 120,
    },
    {
      field: "client_ip",
      headerName: "Client IP",
      width: 120,
    },
    {
      field: "client_mac",
      headerName: "Client MAC",
      width: 160,
    },
    {
      field: "vlan",
      headerName: "VLAN",
      width: 100,
    },
    {
      field: "download_bandwidth",
      headerName: "Down Band",
      width: 100,
    },
    {
      field: "upload_bandwidth",
      headerName: "Upl Band",
      width: 100,
    },
  ];

  return (
    <form className="flex flex-1 flex-col justify-center">
      <Paper className="p-2 py-4 mb-5">
        <Typography>Logout Selected Sessions</Typography>
      </Paper>

      <Paper className="flex flex-col flex-1 p-2 max-h-[75vh] overflow-scroll">
        <DataTable
          columns={columns}
          rows={rows}
          getRowId={(r) => r.userid}
          autoPageSize={false}
          slots={{
            toolbar: null,
          }}
          isPagination={false}
        />
      </Paper>
      <Box sx={{ width: "100%" }}>
        <LinearProgress
          variant="buffer"
          color="secondary"
          value={progress.progress}
          valueBuffer={progress.buffer}
        />
      </Box>
      <Paper elevation={10} className="flex flex-row justify-between p-2">
        {!isProcessed && (
          <>
            <LoadingButton
              color="warning"
              type="button"
              variant="text"
              onClick={() => onCancel(false)}
              startIcon={
                <Icon
                  icon="line-md:menu-to-close-alt-transition"
                  width={15}
                  height={15}
                />
              }
              disabled={isProcessing}
            >
              Cancel
            </LoadingButton>
            <LoadingButton
              variant="contained"
              size="medium"
              startIcon={<Icon icon="line-md:logout" />}
              onClick={handleStartLogout}
              disabled={isProcessing}
            >
              Start Logout
            </LoadingButton>
          </>
        )}
        {isProcessed && (
          <LoadingButton
            variant="text"
            size="small"
            startIcon={<Icon icon="line-md:menu-to-close-alt-transition" />}
            onClick={() => onCancel(true)}
            disabled={isProcessing}
          >
            Logout Done Click to Close.
          </LoadingButton>
        )}
      </Paper>
    </form>
  );
};

export default Form;
