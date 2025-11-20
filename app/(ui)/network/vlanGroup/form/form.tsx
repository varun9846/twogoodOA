"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  VlanGroupCreateType,
  VlanGroupCreateSchema
} from "@/app/core/models/schemas";
import { Paper, TextField, Typography } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import { formatToOptions } from "@/app/core/utils/utils";
import Select from "@/app/core/components/Select";
import { confirmAlert } from "react-confirm-alert";
import {
  GridActionsCellItem,
  GridColDef,
  GridDeleteIcon
} from "@mui/x-data-grid";
import { vlansQueryAll } from "@/app/(ui)/_api/vlans";
import DataTable from "@/app/core/components/Tables/DataTable";

const Page = ({ onCancel, onSubmit, editRow = {} as VlanGroupCreateType }) => {
  const [isSubmitting, setIsSubmmitting] = useState(false);
  const [selectVlanState, setSelectVlanState] = useState({
    options: [],
    isLoading: true
  });
  const [selectedVlanList, setSelectedVlanList] = useState(
    (editRow && editRow.id && editRow.vlans) || []
  );

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors }
  } = useForm<VlanGroupCreateType>({
    resolver: zodResolver(VlanGroupCreateSchema),
    defaultValues: {
      name: (editRow && editRow.id && editRow.name) || "",
      clientDetails: (editRow && editRow.id && editRow.clientDetails) || "",
      description: (editRow && editRow.id && editRow.description) || ""
    }
  });

  const submitData = async (d) => {
    setIsSubmmitting(true);
    let reqData = { ...d };
    if (editRow && editRow.id) {
      reqData.id = editRow.id;
    }
    await onSubmit(reqData);
    setIsSubmmitting(false);
  };

  const proccess = async (data: VlanGroupCreateType) => {
    // let isVlanCheckFailed = !selectedVlanList || selectedVlanList.length == 0;

    // if (isVlanCheckFailed) {
    //   confirmAlert({
    //     message: "Please select at least one Vlan",
    //     buttons: [
    //       {
    //         label: "OK"
    //       }
    //     ]
    //   });
    //   return;
    // }

    const vlans =
      !selectedVlanList || selectedVlanList.length == 0
        ? []
        : selectedVlanList.map((v) => v.id);

    submitData({ ...data, vlans });
  };

  useEffect(() => {
    loadVlan();
  }, []);

  //Vlan
  const loadVlan = async () => {
    const req = {
      noPagination: true
    };
    let res = await vlansQueryAll(req);
    if (res) {
      const options = formatToOptions(res.list, {
        valueColumn: "vlan",
        nameColumn: "vlanName",
        isIdWithNameLabel: true
      });
      setSelectVlanState({
        options: options,
        isLoading: false
      });
    } else {
      setSelectVlanState({
        options: [],
        isLoading: false
      });
    }
  };
  const handleVlanSelectChange = (selectedOption) => {
    if (selectedVlanList && selectedOption) {
      let exist = selectedVlanList.filter(
        (r) => r.value == selectedOption.value
      );
      if (!(exist && exist[0])) {
        const newList = [selectedOption, ...selectedVlanList];
        setSelectedVlanList(newList);
      }
    }
  };
  const handleVlanRemoveClick = (id) => {
    if (selectedVlanList && selectedVlanList.length > 0) {
      let removedList = selectedVlanList.filter((r) => r.id != id);
      if (removedList) {
        setSelectedVlanList(removedList);
      } else {
        setSelectedVlanList([]);
      }
    }
  };
  const planColumns: GridColDef[] = [
    {
      field: "vlan",
      headerName: "Vlan",
      flex: 0.2
    },
    {
      field: "vlanName",
      headerName: "Vlan Name",
      flex: 0.65
    },
    // {
    //   field: "site",
    //   headerName: "Vlan Name",
    //   flex: 0.65
    // },
    {
      field: "actions",
      type: "actions",
      headerName: "",
      flex: 0.15,
      cellClassName: "actions",
      getActions: ({ id }) => {
        return [
          <GridActionsCellItem
            icon={<GridDeleteIcon />}
            label="Delete"
            onClick={(e) => handleVlanRemoveClick(id)}
            color="inherit"
          />
        ];
      }
    }
  ];

  return (
    <form
      className="flex flex-1 flex-col w-screen max-w-screen-md"
      onSubmit={handleSubmit(proccess)}
    >
      <Paper className="p-2 py-4">
        {editRow && editRow.id && (
          <Typography variant="body1">
            Editing Vlan Group
            {/* {editRow?.vlan} */}
          </Typography>
        )}
        {(!editRow || !editRow.id) && (
          <Typography variant="body1">Create Vlan Group Form</Typography>
        )}
      </Paper>
      <div className="flex flex-col mt-5 flex-1 px-3 sm:px-10 gap-3 justify-center">
        <div className="flex flex-1 flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <TextField
              label="name"
              fullWidth
              variant="filled"
              {...register("name")}
              error={!!errors.name}
              helperText={errors.name?.message}
            />

            <TextField
              label="Client details"
              fullWidth
              variant="filled"
              {...register("clientDetails")}
              error={!!errors.clientDetails}
              helperText={errors.clientDetails?.message}
            />
          </div>
          <div>
            <TextField
              label="Description"
              fullWidth
              variant="filled"
              {...register("description")}
              error={!!errors.description}
              helperText={errors.description?.message}
              multiline
              rows={2}
            />
          </div>
        </div>
        <div className="flex flex-col flex-1 sm:flex-row gap-3">
          <Paper className="flex-1 flex flex-col p-3">
            <div>
              <Typography fontSize={12} variant="subtitle2">
                Select Vlans
              </Typography>
            </div>
            <div>
              <Select
                value={""}
                onChange={handleVlanSelectChange}
                options={selectVlanState.options}
                isLoading={selectVlanState.isLoading}
                closeMenuOnSelect={false}
              />
            </div>
            <div className="mt-2">
              <DataTable
                columns={planColumns}
                rows={selectedVlanList}
                autoPageSize={false}
                slots={{
                  toolbar: null
                }}
                isPagination={false}
                // disableColumnFilter
                // disableColumnMenu
                // disableColumnSorting
              />
            </div>
          </Paper>
        </div>
      </div>
      <Paper
        elevation={10}
        className="flex flex-row justify-between p-2 py-4 mt-5"
      >
        <LoadingButton
          color="warning"
          type="button"
          loading={isSubmitting}
          variant="text"
          onClick={onCancel}
          disabled={isSubmitting}
          startIcon={
            <Icon
              icon="line-md:menu-to-close-alt-transition"
              width={15}
              height={15}
            />
          }
        >
          Cancel
        </LoadingButton>
        <LoadingButton
          type="submit"
          loading={isSubmitting}
          disabled={isSubmitting}
          variant="contained"
          startIcon={<Icon icon="line-md:upload-loop" />}
        >
          Submit
        </LoadingButton>
      </Paper>
    </form>
  );
};

const Form = ({ onCancel, onSubmit, editRow = {} as VlanGroupCreateType }) => {
  let processedRow = {};

  if (editRow && editRow.id) {
    processedRow = { ...editRow };
    console.log(processedRow);
  }

  return (
    <Page onCancel={onCancel} onSubmit={onSubmit} editRow={processedRow} />
  );
};

export default Form;
