"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserCreateType, UserCreateSchema } from "@/app/core/models/schemas";
import { FormControl, FormControlLabel, FormLabel, Paper, Radio, RadioGroup, TextField, Typography } from "@mui/material";
import { LoadingButton } from '@mui/lab';
import { Icon } from "@iconify/react/dist/iconify.js";
import Select from '@/app/core/components/Select';
import DataTable from "@/app/core/components/Tables/DataTable";
import { GridActionsCellItem, GridColDef, GridDeleteIcon } from "@mui/x-data-grid";
import { confirmAlert } from 'react-confirm-alert';
import { vlansQueryAll } from '@/app/(ui)/_api/vlans';
import { planQueryAllDB } from '@/app/(ui)/_api/plan';
import { formatToOptions } from "@/app/core/utils/utils";

export default ({ onCancel, onSubmit }) => {

  const [selectedVlanList, setSelectedVlanList] = useState([]);
  const [selectedPlanList, setSelectedPlanList] = useState([]);
  const [isSubmitting, setIsSubmmitting] = useState(false);
  const [selectVlanState, setSelectVlanState] = useState({
    options: [],
    isLoading: true
  });

  const [selectPlanState, setSelectPlanState] = useState({
    options: [],
    isLoading: true
  });

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { errors, touchedFields },
  } = useForm<UserCreateType>({
    resolver: zodResolver(UserCreateSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      organization: "",
      role: null
    },
  });

  useEffect(() => {
    loadVlans();
    loadPlan();
  }, []);

  const submitData = async (d) => {
    setIsSubmmitting(true);
    await onSubmit(d);
    setIsSubmmitting(false);
  }

  const proccess = async (data: UserCreateType) => {
    
    let vlans = [];
    let plans = [];
    if (data.role == "user") {

        let isVlanCheckFailed = (!selectedVlanList || selectedVlanList.length == 0);
        let isPlanCheckFailed = (!selectedPlanList || selectedPlanList.length == 0);

        let msg = '';
        if (isVlanCheckFailed) {
            // Vlan Check
            msg += ` Vlan`;
        } 
        if (isPlanCheckFailed) {
            // Plan Check
            if (msg.includes("Vlan")) {
                msg += ` and`;
            }
            msg += ` Plan`;
        }

        if (isPlanCheckFailed || isVlanCheckFailed) {
            confirmAlert({
                message: 'Please select at least one'+msg+".",
                buttons: [
                  {
                    label: 'OK'
                  }
                ]
            });
            return;
        }

        vlans = selectedVlanList.map((v) => v.id);
        plans = selectedPlanList.map((v) => v.id);

    } 
    submitData({
        ...data,
        vlans,
        plans
    });

  };

  //VLAN
  const loadVlans = async () => {
    const req = {
        "noPagination": true,
        "noUserVlan": true
    }
    let res = await vlansQueryAll(req);
    if (res) {
        const options = formatToOptions(res.list, { valueColumn: "vlan", nameColumn: "vlanName", isIdWithNameLabel: true });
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
}
  const handleVlanSelectChange = (selectedOption) => {
    if (selectedVlanList && selectedOption) {
        let exist = selectedVlanList.filter(r => r.value == selectedOption.value);
        if (!(exist && exist[0])) {
            const newList = [
                selectedOption,
                ...selectedVlanList
            ];
            setSelectedVlanList(newList);
        }
    }
  };
  const handleVlanRemoveClick = (id) => {
    console.log("removing id: "+id);
    if (selectedVlanList && selectedVlanList.length > 0) {
        let removedList = selectedVlanList.filter(r => r.id != id);
        if (removedList) {
            setSelectedVlanList(removedList);
        } else {
            setSelectedVlanList([]);
        }
    }
  }
  const vlanColumns: GridColDef[] = [
        { 
            field: 'value', 
            headerName: 'Vlan',
            flex: 0.2
        },
        { 
            field: 'vlanName', 
            headerName: 'Vlan Name',
            flex: 0.65
        },
        {
            field: 'actions',
            type: 'actions',
            headerName: '',
            flex: 0.15,
            cellClassName: 'actions',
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

  //Plan
  const loadPlan = async () => {
    const req = {
        "noPagination": true,
        "noUserPlan": true
    }
    let res = await planQueryAllDB(req);
    if (res) {
        const options = formatToOptions(res.list, { valueColumn: "planId", nameColumn: "planName", isIdWithNameLabel: true });
        setSelectPlanState({
            options: options,
            isLoading: false
        });
    } else {
        setSelectPlanState({
            options: [],
            isLoading: false
        });
    }
}
  const handlePlanSelectChange = (selectedOption) => {
    if (selectedPlanList && selectedOption) {
        let exist = selectedPlanList.filter(r => r.value == selectedOption.value);
        if (!(exist && exist[0])) {
            const newList = [
                selectedOption,
                ...selectedPlanList
            ];
            setSelectedPlanList(newList);
        }
    }
  };
  const handlePlanRemoveClick = (id) => {
    console.log("removing id: "+id);
    if (selectedPlanList && selectedPlanList.length > 0) {
        let removedList = selectedPlanList.filter(r => r.id != id);
        if (removedList) {
            setSelectedPlanList(removedList);
        } else {
            setSelectedPlanList([]);
        }
    }
  }
  const planColumns: GridColDef[] = [
        { 
            field: 'value', 
            headerName: 'Plan Id',
            flex: 0.2
        },
        { 
            field: 'planName', 
            headerName: 'Plan Name',
            flex: 0.65
        },
        {
            field: 'actions',
            type: 'actions',
            headerName: '',
            flex: 0.15,
            cellClassName: 'actions',
            getActions: ({ id }) => {        
                return [
                    <GridActionsCellItem
                        icon={<GridDeleteIcon />}
                        label="Delete"
                        onClick={(e) => handlePlanRemoveClick(id)}
                        color="inherit"
                    />
                ];
            }
        }
    ];

  return (
        <form className="flex flex-1 flex-col justify-center" onSubmit={handleSubmit(proccess)}>
            <Paper className="p-2" >
                <Typography>
                    Users Form
                </Typography>
            </Paper>
            <div className="flex flex-1 flex-col p-2 md:w-[700px] sm:w-max" >
                <div className="grid grid-cols-2 gap-3" >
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
                </div>
                <div className="mt-3" >
                    <FormControl size="small">
                        <FormLabel id="role">Gender</FormLabel>
                        <RadioGroup
                            row
                            aria-labelledby="role"
                            id="role"
                        >
                            <FormControlLabel 
                                value="admin" 
                                control={<Radio  />} 
                                label="Admin"            
                                {...register("role")}
                            />
                            <FormControlLabel value="user" control={<Radio />} label="User"                             
                                {...register("role")}
                            />
                        </RadioGroup>
                        {errors.role && <Typography fontSize={12} style={{ color: 'red' }}>Required</Typography>}
                    </FormControl>
                </div>
                {(watch && watch("role") == "user") && (
                    <div className="flex flex-col flex-1 mt-3 sm:flex-row" >
                        <div className="flex flex-col flex-1 mt-3" >
                            <div>
                                <Typography fontSize={12} variant="subtitle2" >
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
                                    autoPageSize
                                    slots={{
                                        toolbar: null
                                    }}
                                    // disableColumnFilter
                                    // disableColumnMenu
                                    // disableColumnSorting
                                />
                            </div>
                        </div>
                        <div className="flex flex-col flex-1 mt-3" >
                            <div>
                                <Typography fontSize={12} variant="subtitle2" >
                                    Select Plans For User                        
                                </Typography>
                            </div>
                            <div>
                                <Select
                                    value={""}
                                    onChange={handlePlanSelectChange}
                                    options={selectPlanState.options}
                                    isLoading={selectPlanState.isLoading}
                                    closeMenuOnSelect={false}
                                />
                            </div>
                            <div>
                                <DataTable 
                                    columns={planColumns}
                                    rows={selectedPlanList}
                                    autoPageSize
                                    slots={{
                                        toolbar: null
                                    }}
                                    // disableColumnFilter
                                    // disableColumnMenu
                                    // disableColumnSorting
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <Paper elevation={10} className="flex flex-row justify-between p-2" >
                <LoadingButton
                    color="warning"
                    type="button"
                    loading={isSubmitting}
                    variant="text"
                    size="small"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    startIcon={<Icon icon="line-md:menu-to-close-alt-transition" width={15} height={15}  />}
                >
                    Cancel
                </LoadingButton>
                <LoadingButton
                    type="submit"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    variant="contained"
                    size="small"
                    startIcon={<Icon icon="line-md:upload-loop" />}
                >
                    Submit
                </LoadingButton>
            </Paper>
        </form>
  );
};