"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { VlanCreateType, VlanCreateSchema, CPCreateSchemaType, CPCreateSchema } from "@/app/core/models/schemas";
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
    } = useForm<CPCreateSchemaType>({
    resolver: zodResolver(CPCreateSchema),
    defaultValues: {
        name: "",
        customer: "",
        description: ""
    }
    });

    const submitData = async (data) => {
    setIsSubmmitting(true);
    onSubmit(data);
    setIsSubmmitting(false);
    }


    return (
        <form className="flex flex-1 flex-col justify-center md:w-[600px]" onSubmit={handleSubmit(submitData)}>
            <Paper className="p-2 py-6" >
                NEW CAPTIVE PORTAL
            </Paper>
            <div className="flex flex-1 flex-col p-2 mt-5 " >
                <div className="grid grid-cols-1 gap-3" >
                    
                    <TextField
                        label="Name"
                        fullWidth
                        variant="filled"

                        {...register("name")}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                    />

                    <TextField
                        label="Customer"
                        fullWidth
                        variant="filled"

                        {...register("customer")}
                        error={!!errors.customer}
                        helperText={errors.customer?.message}
                    />

                </div>
                <div className="mt-3" >
                    <TextField

                        label="Description"
                        fullWidth
                        variant="filled"

                        {...register("description")}
                        error={!!errors.description}
                        helperText={errors.description?.message}

                        multiline
                        rows={4}

                    />
                </div>
            </div>
            <Paper elevation={10} className="flex flex-row justify-between p-2 py-4" >
                <LoadingButton
                    color="warning"
                    type="button"
                    loading={isSubmitting}
                    variant="text"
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
                    endIcon={<Icon icon="ic:round-navigate-next" />}
                >
                    Next
                </LoadingButton>
            </Paper>
        </form>
    );
};

export default Form;