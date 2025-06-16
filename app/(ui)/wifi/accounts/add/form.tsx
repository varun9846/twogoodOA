// @ts-nocheck
"use client";
import React, { use, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AccountCreateSchema,
  AccountCreateType,
} from "@/app/core/models/schemas";
import { Paper, TextField, Typography } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import Select from "@/app/core/components/Select";
import { planQueryAllDB } from "@/app/(ui)/_api/plan";
import { formatToOptions } from "@/app/core/utils/utils";
import { useSession } from "next-auth/react";
import { vlansQueryAll } from "@/app/(ui)/_api/vlans";

const Form = ({ onCancel, onSubmit, isLoading }) => {
  const [isSubmitting, setIsSubmmitting] = useState(isLoading);
  const [selectPlanState, setSelectPlanState] = useState({
    options: [],
    isLoading: true,
    selected: null,
  });

  const session = useSession();
  const [userName, setUserName] = useState(null);

  const [vlanOptions, setVlanOptions] = useState([]);
  const [isVlanLoading, setIsVlanLoading] = useState(true);
  const [planOptions, setPlanOptions] = useState([]);
  const [isPlanLoading, setIsPlanLoading] = useState(true);

  useEffect(() => {
    if (session && session.data && session.data.user.name) {
      setUserName(session.data.user.name);
    }
  }, [session]);

  const {
    register,
    control,
    handleSubmit,
    setError,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AccountCreateType>({
    resolver: zodResolver(AccountCreateSchema),
    defaultValues: {
      userid: "",
      password: "",
      phone: "",
      description: "",
      sharing_max: "1",
      vlan: null,
      plan: null,
    },
  });

  useEffect(() => {
    console.log(errors);
  }, [errors]);

  useEffect(() => {
    setIsSubmmitting(isLoading);
  }, [isLoading]);  

  useEffect(() => {
    loadVlans();
  }, []);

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

  const submitData = async (d) => {
    setIsSubmmitting(true);
    if (userName !== null && userName !== "" && userName.length > 0) {
      await onSubmit({
        ...d,
        creator: userName,
      });
    } else {
      alert("Authentication Failure, Try after Relogin. try CTRL+SHIFT+R.");
    }
    setIsSubmmitting(false);
  };

  const proccess = async (data: AccountCreateType) => {
    submitData(data);
  };

  return (
    <form
      className="flex flex-1 flex-col justify-center"
      onSubmit={handleSubmit(proccess)}
    >
      <div className="flex flex-1 flex-col p-2">
        <div className="grid grid-cols-3 gap-3">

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
                    placeholder="Select a Location or Vlan"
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

          <TextField
            label="User ID"
            fullWidth
            variant="outlined"
            defaultValue={""}
            size={"small"}
            {...register("userid")}
            error={!!errors.userid}
            helperText={errors.userid?.message}
          />

          <TextField
            label="Password"
            fullWidth
            variant="outlined"
            defaultValue={""}
            size={"small"}
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <TextField
            label="Sharing max"
            type="number"
            fullWidth
            variant="outlined"
            defaultValue={"1"}
            size={"small"}
            {...register("sharing_max")}
            error={!!errors.sharing_max}
            helperText={errors.sharing_max?.message}
          />

          <TextField
            label="Contact +968"
            fullWidth
            variant="outlined"
            defaultValue={""}
            size={"small"}
            {...register("phone")}
            error={!!errors.phone}
            helperText={errors.phone?.message}
          />
        </div>
        <div className="mt-3">
          <TextField
            label="Description"
            fullWidth
            variant="outlined"
            defaultValue={""}
            size={"small"}
            {...register("description")}
            error={!!errors.description}
            helperText={errors.description?.message}
            multiline
            rows={4}
          />
        </div>
      </div>
      <Paper className="flex flex-row justify-end p-2">
        <div className="w-40 mr-5">
          <LoadingButton
            type="submit"
            loading={isSubmitting}
            disabled={isSubmitting || !selectedVlan || !userName}
            variant="contained"
            size="small"
            startIcon={<Icon icon="line-md:upload-loop" />}
            fullWidth
          >
            Submit
          </LoadingButton>
        </div>
      </Paper>
    </form>
  );
};

export default Form;
