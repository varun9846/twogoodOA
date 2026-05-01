"use client";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { VlanCreateType, VlanCreateSchema, CPCreateSchemaType, CPCreateSchema } from "@/app/core/models/schemas";
import { Paper, TextField, Typography } from "@mui/material";
import { LoadingButton } from '@mui/lab';
import { Icon } from "@iconify/react/dist/iconify.js";

export enum TemplateType {
    STANDARD = "template1",
    MODERN = "modern",
    MINIMAL = "minimal"
}

const Form = ({ onCancel, onSubmit }) => {

    const [isSubmitting, setIsSubmmitting] = useState(false);
    const [templateState, setTemplateState] = useState({
        selected: TemplateType.STANDARD
    });

    const {
    register,
    handleSubmit,
    watch,
    control,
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
                <Paper variant="outlined" className="m-4 px-5 py-2" >
                    <div> Choose Template </div>
                    <div className="grid grid-cols-3 gap-5 mt-2" >
                        <Controller
                            name={"template"}
                            control={control}
                            render={({ field: { onChange, value } }) =>
                                <>
                                    <TemplateCard 
                                        type={TemplateType.MINIMAL} 
                                        selected={value} 
                                        setAsSelected={onChange}
                                    >
                                    <img src="/cp/templates/minimum.png" className="w-full h-auto" />
                                        
                                    </TemplateCard>
                                    <TemplateCard 
                                        type={TemplateType.STANDARD} 
                                        selected={value} 
                                        setAsSelected={onChange}
                                    >
                                        <img src="/cp/templates/standard.png" className="w-full h-auto" />
                                    </TemplateCard>
                                    <TemplateCard 
                                        type={TemplateType.MODERN} 
                                        selected={value} 
                                        setAsSelected={onChange}
                                    >
                                    <img src="/cp/templates/maximum.png" className="w-full h-auto" />
                                    </TemplateCard>
                                </>   
                            }
                        />
                    </div>
                    <div>
                        {errors.template?.message && (
                            <p className="text-sm text-red p-3" > {errors.template?.message} </p>
                        )}
                    </div>        
                </Paper>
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

function TemplateCard({selected, setAsSelected, type, children}) {
    let isSelected = selected == type;
    return (
        <Paper
            elevation={(isSelected ? 10 : 1)}
            className={`relative flex flex-col overflow-hidden cursor-pointer group`}
            onClick={() => setAsSelected(type)} // or your logic
        >
            {children}
            {/* Overlay */}
            <div
                className={`absolute inset-0 transition duration-300 bg-black ${
                isSelected ? 'bg-opacity-0' : 'bg-opacity-60'
                }`}
            />

            <div className="flex justify-center items-center z-10 font-light">
                <p className="text-lg capitalize">{type}</p>
            </div>
        </Paper>
    )
}

export default Form;