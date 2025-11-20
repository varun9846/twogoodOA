"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { TextField } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react";

export default function VlanFilterForm({ onSubmit, isLoading }) {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      keyword: ""
    }
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex items-center gap-4 w-full"
    >
      <TextField
        label="Search by Name, Client Details and Description"
        fullWidth
        variant="outlined"
        size="small"
        {...register("keyword")}
      />

      <LoadingButton
        type="submit"
        loading={isLoading}
        variant="contained"
        size="small"
        startIcon={<Icon icon="tabler:list-search" />}
      >
        Search
      </LoadingButton>
    </form>
  );
}
