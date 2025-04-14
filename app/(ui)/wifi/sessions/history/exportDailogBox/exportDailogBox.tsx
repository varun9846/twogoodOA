import React from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Button
} from "@mui/material";

let ExportDailog = ({ open, onClose, onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: "",
      description: ""
    }
  });

  // Form submission handler
  const handleFormSubmit = async (data) => {
    await onSubmit(data); // This is the callback to handle submission logic (e.g., API call)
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
          <Button onClick={onClose} color="secondary">
            Cancel
          </Button>
          <Button type="submit" color="primary" variant="contained">
            Export
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default ExportDailog;
