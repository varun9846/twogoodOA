// @ts-nocheck
"use client";
import React, { use, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AccountSearchSchema,
  AccountSearchSchemaType,
  ActiveSessionSearchSchema,
  ActiveSessionSearchSchemaType,
  SessionSearchSchema,
  SessionSearchType,
} from "@/app/core/models/schemas";
import { Paper, TextField, Typography } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import Select from "@/app/core/components/Select";
import { confirmAlert } from "react-confirm-alert";
import { vlansQueryAll } from "@/app/(ui)/_api/vlans";
import { formatToOptions } from "@/app/core/utils/utils";
import Datepicker, { DateRangeType } from "react-tailwindcss-datepicker";
import moment from "moment";

export default ({ onSubmit, onMultiDelete, selectedRowsCount }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [vlanOptions, setVlanOptions] = useState([]);
  const [isVlanLoading, setIsVlanLoading] = useState(true);
  const [planOptions, setPlanOptions] = useState([]);
  const [isPlanLoading, setIsPlanLoading] = useState(true);

  const {
    register,
    control,
    handleSubmit,
    setError,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AccountSearchSchemaType>({
    resolver: zodResolver(AccountSearchSchema),
    defaultValues: {
      userId: "",
      vlan: null,
      plan: null,
      dateRange: {
        startDate: moment().format("YYYY-MM-DD"),
        endDate: moment().format("YYYY-MM-DD"),
      },
    },
  });

  useEffect(() => {
    loadVlans();
  }, []);

  useEffect(() => {
    console.log("Errors", errors);
  }, [errors]);

  const loadVlans = async () => {
    const req = {
      noPagination: true,
      noUserVlan: false,
      onlyUserVlans: true,
      includePlans: true,
    };
    let res = await vlansQueryAll(req);
    if (res) {
      const options = formatToOptions(res.list, {
        valueColumn: "vlan",
        nameColumn: "vlanName",
        isIdWithNameLabel: true,
      });
      setVlanOptions(options);
    }
    setIsVlanLoading(false);
  };

  const selectedVlan = watch("vlan");

  useEffect(() => {
    setIsPlanLoading(false);
    // Whenever VLAN changes, reset the plan field to null
    if (selectedVlan && selectedVlan.plans && selectedVlan.plans.length > 0) {
      const options = formatToOptions(selectedVlan.plans, {
        valueColumn: "id",
        nameColumn: "planName",
      });
      setPlanOptions(options);
      setValue("plan", options[0]);
    } else {
      setValue("plan", null);
      setPlanOptions([]);
    }
  }, [selectedVlan]);

  const handleFormSubmit = async (data) => {
    const { vlan } = data;
    if (!vlan || !vlan.id) {
      confirmAlert({
        message: "Select Vlan to search.",
        buttons: [{ label: "Ok" }],
      });
      return;
    }
    setIsSubmitting(true);
    await onSubmit(data);
    setIsSubmitting(false);
  };

  return (
    <form
      className="flex flex-1 flex-col justify-center"
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <div className="flex flex-1 flex-col p-2">
        <div className="grid grid-cols-2 gap-3">
          <Controller
            control={control}
            name="dateRange"
            render={({ field: { onChange, value } }) => (
              <Paper variant="outlined">
                <Datepicker
                  value={value}
                  onChange={onChange}
                  popoverDirection="down"
                />
              </Paper>
            )}
          />

          <TextField
            label="User ID"
            fullWidth
            variant="outlined"
            size="small"
            {...register("userId")}
            error={!!errors.userId}
            helperText={errors.userId?.message}
          />

          <Paper variant="outlined">
            <Controller
              control={control}
              name="vlan"
              render={({ field }) => (
                <>
                  <Select
                    value={field.value}
                    options={vlanOptions}
                    isLoading={isVlanLoading}
                    placeholder="Search by Vlan"
                    closeMenuOnSelect={true}
                    onChange={(val) => field.onChange(val)}
                  />
                </>
              )}
            />
            {errors.vlan && (
              <Typography
                fontSize={12}
                style={{ color: "red" }}
                className="mb-2 pl-2"
              >
                Required
              </Typography>
            )}
          </Paper>

          <Paper variant="outlined">
            <Controller
              control={control}
              name="plan"
              render={({ field }) => (
                <Select
                  value={field.value}
                  isDisabled={isVlanLoading || !selectedVlan}
                  options={planOptions || []}
                  isLoading={isPlanLoading}
                  placeholder={
                    !selectedVlan
                      ? "Select a Vlan"
                      : !selectedVlan.plans || selectedVlan.plans.length === 0
                      ? "No Plan Found For Vlan"
                      : "Select a Plan"
                  }
                  closeMenuOnSelect={true}
                  onChange={(val) => field.onChange(val)}
                />
              )}
            />
            {errors.plan && (
              <Typography
                fontSize={12}
                style={{ color: "red" }}
                className="mb-2 pl-2"
              >
                Required
              </Typography>
            )}
          </Paper>
        </div>
      </div>
      <div className="flex flex-row justify-start gap-2 p-2">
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
        <LoadingButton
          variant="contained"
          size="small"
          startIcon={<Icon icon="line-md:account-delete" />}
          onClick={onMultiDelete}
          disabled={selectedRowsCount === 0}
        >
          Delete Account(s)
        </LoadingButton>
      </div>
    </form>
  );
};
