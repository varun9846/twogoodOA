import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Button
} from "@mui/material";
import { Icon } from "@iconify/react/dist/iconify.js";
import { LoadingButton } from "@mui/lab";

let ExportDailog = ({ open, onClose, onSubmit, defaultValues }) => {

  const [isSubmitting, setIsSubmmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: "",
      description: ""
    }
  });

  // Set default values whenever dialog opens or defaultValues change
  useEffect(() => {
    if (open && defaultValues) {
      reset(defaultValues);
    }
  }, [open, defaultValues, reset]);

  // Form submission handler
  const handleFormSubmit = async (data) => {
    setIsSubmmitting(true);
    await onSubmit(data); // This is the callback to handle submission logic (e.g., API call)
    setIsSubmmitting(false);
    onClose(); // Close dialog after submission
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Create Export</DialogTitle>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogContent className="space-y-4">
          <TextField
            label="Export Name"
            fullWidth
            variant="filled"
            size="small"
            {...register("name", { required: "Export name is required" })}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          <TextField
            label="Description"
            fullWidth
            variant="filled"
            size="small"
            multiline
            rows={4}
            {...register("description", {
              required: "Description is required"
            })}
            error={!!errors.description}
            helperText={errors.description?.message}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} color="error" variant="text"
            size="small">
            Cancel
          </Button>
          <LoadingButton
            type="submit"
            variant="outlined"
            loading={isSubmitting}
            disabled={isSubmitting}
            size="small"
            color="success"
            startIcon={<Icon icon="line-md:download-loop" />}
          >
            Start Exporting
          </LoadingButton>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default ExportDailog;
