"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SessionSearchSchema, SessionSearchType } from "@/app/core/models/schemas";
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
  } = useForm<SessionSearchType>({
    resolver: zodResolver(SessionSearchSchema),
    defaultValues: {  
        ipAddress: "",
        macAddress: "",
        os: "",
        source: "",
        localId: ""
    },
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
                        {...register("localId")}
                        error={!!errors.localId}
                        helperText={errors.localId?.message}
                    />
                    <TextField
                        label="IP Address"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("ipAddress")}
                        error={!!errors.ipAddress}
                        helperText={errors.ipAddress?.message}
                    />
                    <TextField
                        label="MAC Address"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("macAddress")}
                        error={!!errors.macAddress}
                        helperText={errors.macAddress?.message}
                    />
                    <TextField
                        label="OS"
                        type="password"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("os")}
                        error={!!errors.os}
                        helperText={errors.os?.message}
                    />
                    <Select
                        value={selectedVlan}
                        placeholder={"Search by Vlan"}
                        onChange={handleVlanSelectChange}
                        options={selectState.options}
                        isLoading={selectState.isLoading}
                        closeMenuOnSelect={false}
                    />
                    <TextField
                        label="Source"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("source")}
                        error={!!errors.source}
                        helperText={errors.source?.message}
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