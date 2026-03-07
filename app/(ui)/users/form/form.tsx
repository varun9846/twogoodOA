// @ts-nocheck
"use client";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  UserCreateType,
  UserCreateSchema,
  UserUpdateSchema,
  UserUpdateType
} from "@/app/core/models/schemas";
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Paper,
  Radio,
  RadioGroup,
  TextField,
  Typography
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import Select from "@/app/core/components/Select";
import DataTable from "@/app/core/components/Tables/DataTable";
import {
  GridActionsCellItem,
  GridColDef,
  GridDeleteIcon
} from "@mui/x-data-grid";
import { confirmAlert } from "react-confirm-alert";
import { vlansQueryAll } from "@/app/(ui)/_api/vlans";
import { formatToOptions } from "@/app/core/utils/utils";
import { sitesQueryAll } from "../../_api/sites";
import { vlanGroupQueryAll } from "../../_api/vlanGroup";


const Page = ({ onCancel, onSubmit, editRow = {} as UserCreateType }) => {
  const [selectedVlanList, setSelectedVlanList] = useState(
    (editRow && editRow.id && editRow.vlans) || []
  );

  const [selectedVlanGroupList, setSelectedVlanGroupList] = useState(() => {
    // when editing an existing user the incoming vlanGroups array contains join-table
    // objects with shape { vlanGroupId, assignedAt, assignedBy, vlanGroup: {...} }.
    // those entries don't have an `id` field required by MUI DataGrid.  We normalize
    // them to the same shape produced by our select component (which already has an
    // `id` property) so the grid can render and remove items without complaints.
    if (editRow && editRow.id && Array.isArray(editRow.vlanGroups)) {
      return editRow.vlanGroups.map((j) => {
        const vg = j.vlanGroup || {};
        return {
          // unique id used by the grid
          id: j.vlanGroupId,
          // keep a name property for our column definition
          name: vg.name,
          // spread the original vlanGroup details in case callers need them
          ...vg
        };
      });
    }
    return [];
  });

  const [selectSiteState, setSelectSiteState] = useState({
    options: [],
    isLoading: true
  });
  const [selectVlanGroupState, setSelectVlanGroupState] = useState({
    options: [],
    isLoading: true
  });
  const [isSubmitting, setIsSubmmitting] = useState(false);
  const [selectVlanState, setSelectVlanState] = useState({
    options: [],
    isLoading: true
  });

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    control,
    formState: { errors, touchedFields }
  } = useForm<UserCreateType>({
    resolver: zodResolver(
      editRow && editRow.id ? UserUpdateSchema : UserCreateSchema
    ),
    defaultValues: {
      id: (editRow && editRow.id) || null,
      name: (editRow && editRow.id && editRow.name) || "",
      email: (editRow && editRow.id && editRow.email) || "",
      password: "",
      organization: (editRow && editRow.id && editRow.organization) || "",
      role: (editRow && editRow.id && editRow.role) || null,
      site: (editRow && editRow.id && editRow.dedicatedSite) || null
    }
  });

  useEffect(() => {
    loadVlans();
    loadSites();
    loadVlanGroup();
  }, []);

  useEffect(() => {
    console.log(errors);
  }, [errors]);

  const submitData = async (d) => {
    setIsSubmmitting(true);
    await onSubmit(d);
    setIsSubmmitting(false);
  };

  const proccess = async (data: UserCreateType) => {
    let vlans = [];
    let vlanGroups = [];
    if (data.role == "user") {
      let isVlanCheckFailed = !selectedVlanList || selectedVlanList.length == 0;

      let msg = "";
      if (isVlanCheckFailed) {
        // Vlan Check
        msg += ` Vlan`;
      }

      if (isVlanCheckFailed) {
        confirmAlert({
          message: "Please select at least one" + msg + ".",
          buttons: [
            {
              label: "OK"
            }
          ]
        });
        return;
      }

      vlans = selectedVlanList.map((v) => v.id);
      vlanGroups = selectedVlanGroupList.map((v) => v.id);
    }
    submitData({
      ...data,
      vlans,
      vlanGroups
    });
  };

  //Sites
  const loadSites = async () => {
    const req = {
      noPagination: true
    };
    let res = await sitesQueryAll(req);
    if (res) {
      const options = formatToOptions(res.list, {
        valueColumn: "id",
        nameColumn: "name",
        isIdWithNameLabel: false
      });
      setSelectSiteState((old) => ({
        ...old,
        options,
        isLoading: false
      }));
    } else {
      setSelectSiteState((old) => ({
        ...old,
        options: [],
        isLoading: false
      }));
    }
  };

  //VLAN
  const loadVlans = async () => {
    const req = {
      noPagination: true,
      noUserVlan: false
    };
    let res = await vlansQueryAll(req);
    if (res) {
      const options = formatToOptions(res.list, {
        valueColumn: "vlan",
        nameColumn: "vlanName",
        isIdWithNameLabel: true
      });
      setSelectVlanState({
        options,
        isLoading: false
      });
    } else {
      setSelectVlanState({
        options: [],
        isLoading: false
      });
    }
  };
  // VlanGroup
  const loadVlanGroup = async () => {
    const req = {
      noPagination: true
    };
    let res = await vlanGroupQueryAll(req);
    console.log("vlan group res", res);
    if (res) {
      const options = formatToOptions(res.list, {
        valueColumn: "id",
        nameColumn: "name",
        isIdWithNameLabel: false
      });
      setSelectVlanGroupState((old) => ({
        ...old,
        options,
        isLoading: false
      }));
    } else {
      setSelectVlanGroupState((old) => ({
        ...old,
        options: [],
        isLoading: false
      }));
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
  // Vlan Group Handlers
  const handleVlanGroupSelectChange = (selectedOption) => {
    if (selectedVlanGroupList && selectedOption) {
      let exist = selectedVlanGroupList.filter(
        (r) => r.value == selectedOption.value
      );
      if (!(exist && exist[0])) {
        const newList = [selectedOption, ...selectedVlanGroupList];
        console.log("Selected Vlan Groups", newList);
        setSelectedVlanGroupList(newList);
      }
    }
  };

    const handleVlanGroupRemoveClick = (id) => {
    if (selectedVlanGroupList && selectedVlanGroupList.length > 0) {
      let removedList = selectedVlanGroupList.filter((r) => r.id != id);
      if (removedList) {
        setSelectedVlanGroupList(removedList);
      } else {
        setSelectedVlanGroupList([]);
      }
    }
  };

  const vlanColumns: GridColDef[] = [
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
  
  const vlanGroupColumns: GridColDef[] = [
    
    {
      field: "name",
      headerName: "Vlan Group Name",
      flex: 0.65
    },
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
            onClick={(e) => handleVlanGroupRemoveClick(id)}
            color="inherit"
          />
        ];
      }
    }
  ];

  return (
    <form
      className="flex flex-1 flex-col justify-center"
      onSubmit={handleSubmit(proccess)}
    >
      <Paper className="p-2 py-4 mb-5">
        <Typography>User Form</Typography>
      </Paper>
      <div className="flex flex-1 flex-col p-2 md:w-[700px] sm:w-max ">
        <Paper className="grid grid-cols-2 gap-3 p-2">
          <TextField
            label="Name"
            fullWidth
            variant="outlined"
            defaultValue={""}
            size={"small"}
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          <TextField
            label="Email"
            fullWidth
            variant="outlined"
            defaultValue={""}
            size={"small"}
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            variant="outlined"
            defaultValue={""}
            size={"small"}
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          <TextField
            label="organization"
            fullWidth
            variant="outlined"
            defaultValue={""}
            size={"small"}
            {...register("organization")}
            error={!!errors.organization}
            helperText={errors.organization?.message}
          />
        </Paper>
        <Paper className="mt-3 p-2">
          <FormControl size="small">
            <FormLabel id="role">Role</FormLabel>
            <RadioGroup
              value={watch("role")}
              row
              aria-labelledby="role"
              id="role"
            >
              <FormControlLabel
                value="admin"
                control={<Radio />}
                label="Admin"
                {...register("role")}
              />
              <FormControlLabel
                value="user"
                control={<Radio />}
                label="User"
                {...register("role")}
              />
              <FormControlLabel
                value="omantelNOC"
                control={<Radio />}
                label="Omantel NOC"
                {...register("role")}
              />
            </RadioGroup>
            {errors.role && (
              <Typography fontSize={12} style={{ color: "red" }}>
                Required
              </Typography>
            )}
          </FormControl>
        </Paper>
        {watch && watch("role") == "user" && (
          <div className="flex flex-col flex-1 mt-3 gap-3 sm:flex-col">
            <Paper className="p-2">
              <Controller
                control={control}
                name="site"
                render={({ field }) => (
                  <>
                    <label
                      id="accessCodeToggle"
                      className="text-sm flex items-center gap-1"
                    >
                      {field.value ? (
                        <Icon icon="openmoji:check-mark" />
                      ) : (
                        <>
                          <Icon icon="openmoji:cross-mark" />
                        </>
                      )}
                      Dedicated Site (VSG)
                    </label>
                    <Select
                      value={field.value}
                      onChange={(selectedOption) => {
                        field.onChange(selectedOption);
                      }}
                      options={selectSiteState.options}
                      isLoading={selectSiteState.isLoading}
                      closeMenuOnSelect={true}
                      isClearable={true}
                    />
                    {errors.site?.message && (
                      <Typography fontSize={12} style={{ color: "red" }}>
                        Required
                      </Typography>
                    )}
                  </>
                )}
              />
            </Paper>
            <Paper className="flex flex-col flex-1 p-2">
              <div>
                <Typography fontSize={12} variant="subtitle2">
                  Select Vlans For User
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
              <div>
                <DataTable
                  columns={vlanColumns}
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

            {/* //Vlan Groups will be added in future, for now only Vlans */}

            <Paper className="flex flex-col flex-1 p-2">
              <div>
                <Typography fontSize={12} variant="subtitle2">
                  Select Vlan Group For User
                </Typography>
              </div>
              <div>
                <Select
                  value={""}
                  onChange={handleVlanGroupSelectChange}
                  options={selectVlanGroupState.options.filter(
                    (opt) =>
                      !selectedVlanGroupList.some(
                        (sel) => sel.id === opt.value
                      )
                  )}
                  isLoading={selectVlanGroupState.isLoading}
                  closeMenuOnSelect={false}
                />
              </div>
              <div>
                <DataTable
                  columns={vlanGroupColumns}
                  rows={selectedVlanGroupList}
                  getRowId={(r) => r.id || r.vlanGroupId}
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
        )}
      </div>
      
      



      <Paper elevation={10} className="flex flex-row justify-between p-2">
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

const Form = ({ onCancel, onSubmit, editRow = {} as UserCreateType }) => {
  let processedRow = {};

  if (editRow && editRow.id) {
    let siteSelectOption = null;

    if (editRow.dedicatedSite && editRow.dedicatedSite.id) {
      siteSelectOption = {
        label: editRow.dedicatedSite.name,
        value: editRow.dedicatedSite.id,
        ...editRow.dedicatedSite
      };
    }

    processedRow = { ...editRow, dedicatedSite: siteSelectOption };
  }

  return (
    <Page onCancel={onCancel} onSubmit={onSubmit} editRow={processedRow} />
  );
};

export default Form;
