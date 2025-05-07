"use client";
// @ts-nocheck
import Button from "@mui/material/Button";
import { useState } from "react";
import { Control, Controller, useForm } from "react-hook-form";
import { MediaType } from "@/app/core/models/schemas";
import { Drawer, Paper } from "@mui/material";
import { ImageCard, Media } from "../../media/page";
import { MediaSelector } from "./MediaSelector";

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
          const updated = [...(value || []), { id: null }];
          onChange(updated);
        };

        const handleRemove = (id: number) => {
          const updated = value.filter((item: any) => item.id !== id);
          onChange(updated);
        };

        const handleImageChange = (id: number, newImg: any) => {
          const updated = value.map((item: any) =>
            item.id === id ? { ...item, img: newImg } : item
          );
          onChange(updated);
        };

        return (
          <Paper
            variant="elevation"
            elevation={2}
            className="flex flex-col p-2"
          >
            <div className="flex items-center justify-between text-sm">
              {label && <label>{label}</label>}
              <Button
                onClick={handleAdd}
                variant="text"
                size="small"
                color="success"
              >
                Add
              </Button>
            </div>

            <div className="mt-2 space-y-2">
              {(value || []).length > 0 ? (
                value.map((item: any, index: number) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-2 border p-2 rounded-md"
                  >
                    <MediaSelector
                      img={item.img}
                      onChange={(newImg) => handleImageChange(item.id, newImg)}
                    />
                    <IconButton
                      onClick={() => handleRemove(item.id)}
                      size="small"
                    >
                      <Trash2 size={18} />
                    </IconButton>
                  </div>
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
