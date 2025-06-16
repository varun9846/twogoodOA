"use client";
import React, { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  CardContent,
  Typography
} from "@mui/material";
import { Icon } from "@iconify/react/dist/iconify.js";
import { MediaType } from "../../../../core/models/schemas";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

type ImageCardProps = {
  img: MediaType;
  onSelect?: (img: MediaType) => void;
  isSelected?: boolean
};

const ImageCard = ({ img, onSelect = null, isSelected = false }: ImageCardProps) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handleOnSelectClick = () => {
    onSelect(img); // Call parent onSelect with image data
  };

  const handlePreviewClick = () => {
    setIsLightboxOpen(true); // Open the Lightbox
  };

  return (
    <div>
      <Card className={`relative group overflow-hidden rounded-xl shadow-lg transition-all duration-300 z-10 transform cursor-pointer hover:shadow-xl hover:scale-105 hover:z-20 ${isSelected ? " outline-double outline-4 outline-primary" : ""}`}>
        <img
          src={img.imageURL}
          alt={img.imageName}
          className="w-full h-auto object-cover rounded-t-xl transition-opacity duration-300"
        />

        <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 rounded-xl shadow-lg" />

        <div className="absolute inset-0 flex flex-row items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <Button
            startIcon={<Icon icon="lets-icons:view-duotone" width={20} height={20} />}
            variant="contained"
            size="small"
            color="primary"
            className="bg-white text-black hover:bg-gray-200"
            onClick={handlePreviewClick}
          >
            Preview
          </Button>

          {onSelect && !isSelected && (
            <Button
              startIcon={<Icon icon="fluent:select-all-on-16-filled" width={20} height={20} />}
              variant="contained"
              size="small"
              color="primary"
              className="bg-white text-black hover:bg-gray-200"
              onClick={handleOnSelectClick}
            >
              Select
            </Button>
          )}
        </div>

        <CardContent className="!p-2 z-30 relative">
          <Typography variant="h6" className="text-gray-900 dark:text-white !text-[12px] break-words !p-0">
            {img.imageName}
          </Typography>
          {/* <Typography variant="caption" className="text-gray-600 dark:text-gray-300 !text-[10px]">
            {img.User.name} – {img.User.organization}
          </Typography> */}
          <div className="flex justify-between items-center !mt-0">
            <Typography className="text-gray-600 dark:text-gray-300 !text-[10px]">
              {img.dimension}
            </Typography>
            <Typography className="text-gray-500 dark:text-gray-400 !text-[10px]">
              {new Date(img.uploadAt).toLocaleDateString()}
            </Typography>
          </div>
        </CardContent>
      </Card>

      {isLightboxOpen && (
        <Lightbox
          open={isLightboxOpen}
          close={() => setIsLightboxOpen(false)}
          slides={[{ src: img.imageURL, alt: img.imageName }]}
        />
      )}
    </div>
  );
};

export default ImageCard;