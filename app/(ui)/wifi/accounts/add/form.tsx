"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AccountCreateSchema, AccountCreateType } from "@/app/core/models/schemas";
import { Paper, TextField, Typography } from "@mui/material";
import { LoadingButton } from '@mui/lab';
import { Icon } from "@iconify/react/dist/iconify.js";
import Select from "@/app/core/components/Select";
import { planQueryAllDB } from "@/app/(ui)/_api/plan";
import { formatToOptions } from "@/app/core/utils/utils";
import { useSession } from "next-auth/react";

const Form = ({ onCancel, onSubmit }) => {

  const [isSubmitting, setIsSubmmitting] = useState(false);
  const [selectPlanState, setSelectPlanState] = useState({
    options: [],
    isLoading: true,
    selected: null
  });
  
  const session = useSession();
  const [userName, setUserName] = useState(null);

  useEffect(() => {
    if (session && session.data && session.data.user.name) {
      setUserName(session.data.user.name);
    }
  }, [session]);

  useEffect(() => {
    loadPlans();
  }, []);

  //Plan
  const loadPlans = async () => {
    const req = {
        "noPagination": true,
        "noUserPlan": false,
        "onlyUserPlans": true
    }
    let res = await planQueryAllDB(req);
    if (res) {
        const options = formatToOptions(res.list, { valueColumn: "planId", nameColumn: "planName", isIdWithNameLabel: true });
        setSelectPlanState({
            options: options,
            isLoading: false,
            selected: (options && options[0])
        });
    } else {
        setSelectPlanState({
            options: [],
            isLoading: false,
            selected: null
        });
    }
  }
  const handlePlanSelectChange = (selectedOption) => {
    if (selectedOption) {
        setSelectPlanState((prev) => ({
          ...prev,
          selected: selectedOption
        }));
    }
  };

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<AccountCreateType>({
    resolver: zodResolver(AccountCreateSchema),
    defaultValues: {
        userid: "",
        password: "",
        phone: "",
        description: "",
        sharing_max: "1" 
    }
  });

  const submitData = async (d) => {
    
    const planName = (selectPlanState && selectPlanState.selected && selectPlanState.selected.planName) || null;
    if (!planName || planName.length == 0)  return;

    setIsSubmmitting(true);
    if (userName !== null && userName !== "" && userName.length > 0) {
      await onSubmit({
          ...d,
          plan_name: planName,
          creator: userName
      });
    } else {
      alert("Authentication Failure, Try after Relogin. try CTRL+SHIFT+R.");
    }
    setIsSubmmitting(false);

  }

  const proccess = async (data: AccountCreateType) => {    
    submitData(data);
  };

  return (
        <form className="flex flex-1 flex-col justify-center" onSubmit={handleSubmit(proccess)}>
            <div className="flex flex-1 flex-col p-2" >
                <div className="grid grid-cols-3 gap-3" >
                    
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

                    <Select
                        value={selectPlanState.selected}
                        onChange={handlePlanSelectChange}
                        options={selectPlanState.options}
                        isLoading={selectPlanState.isLoading}
                        placeholder={"Plan"}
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
                <div className="mt-3" >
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
            <Paper className="flex flex-row justify-end p-2" >
                <div className="w-40 mr-5" >
                    <LoadingButton
                        type="submit"
                        loading={isSubmitting}
                        disabled={(isSubmitting || (!selectPlanState.selected) || (!userName))}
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