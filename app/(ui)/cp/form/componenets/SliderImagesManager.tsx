// @ts-nocheck
"use client";
import Button from "@mui/material/Button";
import { useState } from "react";
import { Control, Controller, useForm } from "react-hook-form";
import { MediaType } from "@/app/core/models/schemas";
import { Drawer, IconButton, Paper } from "@mui/material";
import { ImageCard, Media } from "../../media/page";
import { MediaSelector } from "./MediaSelector";
import { Icon } from "@iconify/react/dist/iconify.js";

type Props = {
  name: string;
  control: Control<any>;
  label?: string;
  error?: string;
};

export const SliderImagesManager = ({ name, control, label, error }: Props) => {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={[]} // Ensure it's an array
      render={({ field: { onChange, value } }) => {
        const handleAdd = () => {
          const updated = [...(value || []), { id: new Date(), isEmpty: true }];
          onChange(updated);
        };

        const handleRemove = (id: string) => {
          const updated = value.filter((item: any) => item.id !== id);
          onChange(updated);
        };

        const handleImageChange = (id: string, newImg: any) => {
          console.log("updating", { id, newImg });
          const updated = value.map((item: any) =>
            item.id === id ? { ...newImg } : item
          );
          console.log("updated", { id, newImg });

          onChange(updated);
        };

        console.log("Slider Images", { value });

        return (
          <Paper
            variant="elevation"
            elevation={2}
            className="flex flex-col p-2"
          >
            <div className="flex flex-row items-center justify-between text-sm">
              {label && <label>{label}</label>}
              <Button
                onClick={handleAdd}
                variant="contained"
                size="small"
                color="primary"
                startIcon={<Icon icon="flat-color-icons:add-image" />}
              >
                Add
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(value || []).length > 0 ? (
                value.map((item: MediaType, index: number) => (
                  <MediaSelector
                    label={`Slide-${index + 1}`}
                    value={item.isEmpty ? null : item}
                    onChange={(newValue) =>
                      handleImageChange(item?.id, newValue)
                    }
                    onRemove={() => handleRemove(item?.id)}
                  />
                ))
              ) : (
                <span className="text-gray-500 text-sm">
                  Click "Add" to add images
                </span>
              )}
            </div>

            {error && <p style={{ color: "red", marginTop: "4px" }}>{error}</p>}
          </Paper>
        );
      }}
    />
  );
};
