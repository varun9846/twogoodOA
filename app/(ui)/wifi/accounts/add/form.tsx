"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { VlanCreateType, VlanCreateSchema } from "@/app/core/models/schemas";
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
  } = useForm<VlanCreateType>({
    resolver: zodResolver(VlanCreateSchema),
    defaultValues: {
    }
  });

  const submitData = async (d) => {
    setIsSubmmitting(true);
    await onSubmit(d);
    setIsSubmmitting(false);
  }

  const proccess = async (data: VlanCreateType) => {    
    submitData(data);
  };

  return (
        <form className="flex flex-1 flex-col justify-center" onSubmit={handleSubmit(proccess)}>
            <div className="flex flex-1 flex-col p-2" >
                <div className="grid grid-cols-3 gap-3" >
                    
                    <TextField
                        label="Vlan"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("vlan")}
                        error={!!errors.vlan}
                        helperText={errors.vlan?.message}
                    />

                    <TextField
                        label="Vlan Name"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("vlanName")}
                        error={!!errors.vlanName}
                        helperText={errors.vlanName?.message}
                    />

                    <TextField
                        label="Owner Name"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("ownerName")}
                        error={!!errors.ownerName}
                        helperText={errors.ownerName?.message}
                    />

                    <TextField
                        label="GPS Coordinates"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("GPSCoordinates")}
                        error={!!errors.GPSCoordinates}
                        helperText={errors.GPSCoordinates?.message}
                    />

                    <TextField
                        label="City"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("city")}
                        error={!!errors.city}
                        helperText={errors.city?.message}
                    />
                    <TextField
                        label="Location Type"
                        fullWidth
                        variant="outlined"
                        defaultValue={""}
                        size={"small"}
                        {...register("locationType")}
                        error={!!errors.locationType}
                        helperText={errors.locationType?.message}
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