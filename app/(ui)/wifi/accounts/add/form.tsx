"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AccountCreateSchema, AccountCreateType } from "@/app/core/models/schemas";
import { Paper, TextField, Typography } from "@mui/material";
import { LoadingButton } from '@mui/lab';
import { Icon } from "@iconify/react/dist/iconify.js";

const Form = ({ onCancel, onSubmit }) => {

  const [isSubmitting, setIsSubmmitting] = useState(false);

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
    setIsSubmmitting(true);
    await onSubmit(d);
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
                        disabled={isSubmitting}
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