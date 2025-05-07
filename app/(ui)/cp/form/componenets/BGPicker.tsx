"use client";
// @ts-nocheck
import Button from "@mui/material/Button";
import { useState } from "react";
import { Control, Controller, useForm } from "react-hook-form";
import { MediaType } from "@/app/core/models/schemas";
import { ButtonGroup, Drawer, Paper, Typography } from "@mui/material";
import { ImageCard, Media } from "../../media/page";
import { Icon } from "@iconify/react/dist/iconify.js";
import { MediaSelector } from "./MediaSelector";
import { ColorSelector } from "./ColorSelector";

type InputProps = {
    name: string;
    label?: string;
    error?: string;
};



type Props = {
    BGType: InputProps;
    BGImage?: InputProps;
    BGColor?: InputProps;
    control: Control<any>;
};

export const BGPicker = ({ BGType, BGImage, BGColor, control }: Props) => {
  
  
  
    return (
        <Controller
            name={BGType.name}
            control={control}
            render={({ field: { onChange, value } }) => (
                <Paper variant="elevation" elevation={2} className="flex flex-col p-4 gap-2">
                    <div className="flex flex-row items-center justify-between">
                        {BGType.label && (
                            <Typography className="text-sm text-gray-700">{BGType.label}</Typography>
                        )}
            
                        <ButtonGroup variant="contained" size="small">
                            <Button
                                onClick={() => onChange("color")}
                                color={value === "color" ? "primary" : "inherit"}
                                className={value === "color" ? "shadow-md" : ""}
                                startIcon={<Icon icon="ic:baseline-color-lens" />}
                            >
                                Color
                            </Button>
                            <Button
                                onClick={() => onChange("image")}
                                color={value === "image" ? "primary" : "inherit"}
                                className={value === "image" ? "shadow-md" : ""}
                                startIcon={<Icon icon="ic:baseline-perm-media"/> }
                            >
                                Image
                            </Button>
                        </ButtonGroup>
                    </div>
                    <div className="mt-2">
                        {value === "image" && (
                            <MediaSelector 
                                name={BGImage.name}
                                control={control}
                                label={BGImage.label}
                                error={BGImage.error}
                            />
                        )}
                        {value === "color" && (
                            <ColorSelector 
                                name={BGColor.name}
                                control={control}
                                label={BGColor.label}
                                error={BGColor.error}
                            />
                        )}
                    </div>
                    {BGType.error && (
                        <Typography variant="caption" className="text-red-500">
                            {BGType.error}
                        </Typography>
                    )}
                </Paper>
            )}
      />
    );
  };