"use client";
import React, { useRef, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormType, LoginSchema } from "@/app/core/models/schemas";
import { Alert, Button, Paper, TextField, Typography } from "@mui/material";
import { LoadingButton } from '@mui/lab';
import { login } from "../../_api/auth";
import { Icon } from "@iconify/react/dist/iconify.js";

export default ({ onCancel, onSubmit }) => {

  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields },
  } = useForm<LoginFormType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: ""
    },
  });

  const [isSubmitting, setIsSubmmitting] = useState(false);

  const proccess = async (data: LoginFormType) => {
    setIsSubmmitting(true);
    onSubmit(data);
    setIsSubmmitting(false);
  };

  return (
    <div className="flex flex-1 flex-col">
        <Paper className="p-2" >
            <Typography>
                Users Form
            </Typography>
        </Paper>
        <div className="flex flex-1 flex-col justify-center items-center p-2" >
            <form onSubmit={handleSubmit(proccess)}>
                <div className="grid grid-cols-3 gap-4" >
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
                </div>
            </form>
        </div>
        <Paper elevation={10} className="flex flex-row justify-between p-2" >

            <LoadingButton
                color="warning"
                type="submit"
                loading={isSubmitting}
                variant="text"
                size="small"
                onClick={onCancel}
                startIcon={<Icon icon="line-md:menu-to-close-alt-transition" width={15} height={15}  />}
            >
                Cancel
            </LoadingButton>

            <LoadingButton
                type="submit"
                loading={isSubmitting}
                variant="contained"
                size="small"
                startIcon={<Icon icon="line-md:upload-loop" />}
            >
                Submit
            </LoadingButton>

        </Paper>
    </div>

  );
};