"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ActiveSessionSearchSchema, ActiveSessionSearchSchemaType, SessionSearchSchema, SessionSearchType } from "@/app/core/models/schemas";
import { TextField } from "@mui/material";
import { LoadingButton } from '@mui/lab';
import { Icon } from "@iconify/react/dist/iconify.js";
import Select from '@/app/core/components/Select';
import { confirmAlert } from 'react-confirm-alert';
import { vlansQueryAll } from '@/app/(ui)/_api/vlans';
import { formatToOptions } from "@/app/core/utils/utils";
import Datepicker, { DateRangeType } from "react-tailwindcss-datepicker";
import moment from "moment";

export default ({onSubmit }) => {

  const [selectedVlan, setSelectedVlan] = useState(null);
  const [isSubmitting, setIsSubmmitting] = useState(false);
  const [selectState, setSelectState] = useState({
    options: [],
    isLoading: true
  });

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { errors, touchedFields },
  } = useForm<ActiveSessionSearchSchemaType>({
    resolver: zodResolver(ActiveSessionSearchSchema),
    defaultValues: {
        userId: "",
        client_ip: "",
        client_mac: ""
    }
  });

  useEffect(() => {
    loadVlans();
  }, []);

  const loadVlans = async () => {
    const req = {
        "noPagination": true,
        "noUserVlan": false,
        "onlyUserVlans": true
    }
    let res = await vlansQueryAll(req);
    if (res) {
        const options = formatToOptions(res.list, { valueColumn: "vlan", nameColumn: "vlanName", isIdWithNameLabel: true });
        setSelectState({
            options,
            isLoading: false
        });
    } else {
        setSelectState({
            options: [],
            isLoading: false
        });
    }
  }

  const submitData = async (d) => {
    setIsSubmmitting(true);
    await onSubmit(d);
    setIsSubmmitting(false);
  }

  const proccess = async (data: SessionSearchType) => {
    if (dateRange.endDate != null && dateRange.startDate != null) {
        submitData({data, dateRange, selectedVlan});
    } else {
        confirmAlert({
            message: 'Select Date Range to search.',
            buttons: [
              {
                label: 'Ok'
              }
            ]
        });
    }
  };

  const handleVlanSelectChange = (selectedOption) => {
    setSelectedVlan(selectedOption);
  };

    const [dateRange, setDateRange] = useState({
        startDate: moment(new Date()).format("yyyy-MM-DD"),
        endDate: moment(new Date()).format("yyyy-MM-DD")
    });

    const handleDateRangeChange = newValue => {
        setDateRange(newValue);
    };

  return (
        <form className="flex flex-1 flex-col justify-center" onSubmit={handleSubmit(proccess)}>
            <div className="flex flex-1 flex-col p-2" >

                <div className="grid grid-cols-2 gap-3" >
                    <Datepicker value={dateRange} onChange={handleDateRangeChange} />
                    <TextField
                        label="User ID"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("userId")}
                        error={!!errors.userId}
                        helperText={errors.userId?.message}
                    />
                    <TextField
                        label="Client IP"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("client_ip")}
                        error={!!errors.client_ip}
                        helperText={errors.client_ip?.message}
                    />
                    <TextField
                        label="Client MAC"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("client_mac")}
                        error={!!errors.client_mac}
                        helperText={errors.client_mac?.message}
                    />
                    <Select
                        value={selectedVlan}
                        placeholder={"Search by Vlan"}
                        onChange={handleVlanSelectChange}
                        options={selectState.options}
                        isLoading={selectState.isLoading}
                        closeMenuOnSelect={false}
                    />
                </div>
                
            </div>
            <div className="flex flex-row justify-between p-2" >
                <LoadingButton
                    type="submit"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    variant="contained"
                    size="small"
                    startIcon={<Icon icon="line-md:upload-loop" />}
                >
                    Search
                </LoadingButton>
            </div>
        </form>
  );
};