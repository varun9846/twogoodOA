"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Paper } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import Select from "@/app/core/components/Select";
import { confirmAlert } from "react-confirm-alert";
import { vlansQueryAll } from "@/app/(ui)/_api/vlans";
import { formatToOptions } from "@/app/core/utils/utils";
import Datepicker from "react-tailwindcss-datepicker";
import moment from "moment";
import { useSearchParams, useRouter } from "next/navigation";

export default () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");

  const [selectedVlan, setSelectedVlan] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectState, setSelectState] = useState({
    options: [],
    isLoading: true,
  });
  const [dateRange, setDateRange] = useState({
    startDate: moment(new Date()).format("yyyy-MM-DD"),
    endDate: moment(new Date()).format("yyyy-MM-DD"),
  });
  
  const { handleSubmit } = useForm();

  useEffect(() => {
    loadVlans();
  }, []);

  const loadVlans = async () => {
    const req = {
      noPagination: true,
      noUserVlan: false,
      onlyUserVlans: true,
    };
    let res = await vlansQueryAll(req);
    if (res) {
      const options = formatToOptions(res.list, {
        valueColumn: "vlan",
        nameColumn: "vlanName",
        isIdWithNameLabel: true,
      });
      setSelectState({
        options,
        isLoading: false,
      });
    } else {
      setSelectState({
        options: [],
        isLoading: false,
      });
    }
  };

  const proccess = async () => {
    console.log("dateRange : ", dateRange);
    if (dateRange.endDate != null && dateRange.startDate != null) {
      if (!selectedVlan) {
      confirmAlert({
        message: "Select A Vlan From Filter.",
        buttons: [{ label: "OK" }],
      });
      return;
    }
      setIsSubmitting(true);
      // Build the final URL
      const redirectUrl = `${nextPath}?vlan=${selectedVlan.value}&from=${dateRange.startDate}&to=${dateRange.endDate}`;

      router.push(redirectUrl); // Redirect with params
      setIsSubmitting(false);
    } else {
      confirmAlert({
        message: "Select Date Range to search.",
        buttons: [
          {
            label: "Ok",
          },
        ],
      });
    }
  };

  const handleVlanSelectChange = (selectedOption) => {
    setSelectedVlan(selectedOption);
  };


  const handleDateRangeChange = (newValue) => {
    setDateRange(newValue);
  };

  return (
    <form
      className="flex flex-1 flex-col justify-center"
      onSubmit={handleSubmit(proccess)}
    >
      <div className="flex flex-1 flex-col p-2">
        <div className="grid grid-cols-2 gap-3">
          <Paper variant="outlined">
            <Datepicker value={dateRange} onChange={handleDateRangeChange} readOnly={true} popoverDirection="down" />
          </Paper>
          <Select
            value={selectedVlan}
            placeholder={"Search by Vlan"}
            onChange={handleVlanSelectChange}
            options={selectState.options}
            isLoading={selectState.isLoading}
            closeMenuOnSelect={true}
          />
        </div>
      </div>
      <div className="flex flex-row justify-start gap-2 p-2">
        <LoadingButton
          type="submit"
          loading={isSubmitting}
          disabled={isSubmitting}
          variant="contained"
          size="small"
          startIcon={<Icon icon="fluent-mdl2:generate" />}
        >
          Generate Report
        </LoadingButton>
      </div>
    </form>
  );
};