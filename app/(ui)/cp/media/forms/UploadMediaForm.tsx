// @ts-nocheck
"use client";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Paper, TextField } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react";
import { useDropzone } from "react-dropzone";
import axios from "axios"; // Axios for uploading
import { useSession } from "next-auth/react";

const schema = z.object({
  imageName: z.string().min(1, "Image name is required"),
  imageFile: z
    .any()
    .refine(
      (file) =>
        file && ["image/jpeg", "image/png", "image/jpg", "image/x-icon"].includes(file.type),
      "Only JPG, JPEG, PNG or ICO files are allowed"
    )
});

export type UploadMediaFormType = z.infer<typeof schema>;

export default function UploadMediaForm({ onSubmit, onCancel }) {
  const session = useSession();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0); // Track upload progress
  const [previewImage, setPreviewImage] = useState<string | null>(null); // Store image preview
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors }
  } = useForm<UploadMediaFormType>({
    resolver: zodResolver(schema)
  });

  const imageFile = watch("imageFile");

  useEffect(() => {});

  const handleDrop = (acceptedFiles: File[]) => {
    console.log("File seelected", acceptedFiles);
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setValue("imageFile", file, { shouldValidate: true });

      // Set preview image
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async (data: UploadMediaFormType) => {
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("image", data.imageFile);
    formData.append("imageName", data.imageName);
    formData.append("userId", session.data.user.id);
    formData.append("serverIp", "serverIp");

    try {
      const response = await axios.post(
        "/api/imageManager/uploader",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          },
          onUploadProgress: (progressEvent) => {
            const percentage = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            console.log("Progress called", progressEvent);
            setUploadProgress(percentage); // Update progress bar
          }
        }
      );

      // Handle success response
      console.log(response.data);
      onSubmit(response.data);
    } catch (error) {
      console.error("Error uploading image", error);
      // Handle error case
    } finally {
      setIsSubmitting(false);
      setUploadProgress(0); // Reset progress after upload
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleDrop,
    accept: {
      "image/jpeg": [],
      "image/png": [],
      "image/jpg": [],
      "image/x-icon": []
    },
    multiple: false
  });

  return (
    <div className="flex align-middle justify-center">
      <form
        onSubmit={(e) => {
          console.log("Called", e);
          handleSubmit(handleUpload)(e);
          e.stopPropagation(); // Stop event from bubbling
          e.preventDefault();  // Stop default form behavior
          
        }}
        className="flex-1 max-w-screen-lg p-4"
      >
        <Paper elevation={3} className="p-2 flex flex-col gap-4">
          <TextField
            label="Image Name"
            fullWidth
            size="small"
            {...register("imageName")}
            error={!!errors.imageName}
            helperText={errors.imageName?.message}
          />

          <div
            {...getRootProps()}
            className={`border-2 border-dashed p-4 rounded-md text-center cursor-pointer ${
              isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
            }`}
          >
            <input {...getInputProps()} />
            {imageFile ? (
              <div className="flex flex-col items-center">
                <img
                  src={previewImage || ""}
                  alt="Preview"
                  className=" h-60 object-cover mb-2"
                />
                <p>{imageFile.name}</p>
              </div>
            ) : (
              <p>Drag & drop an image here, or click to select</p>
            )}
            {errors.imageFile && (
              <p className="text-red-500 text-sm mt-1">
                {errors.imageFile.message}
              </p>
            )}
          </div>

          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="mt-2">
              <div className="text-sm mb-1">Uploading... {uploadProgress}%</div>
              <div className="bg-gray-200 rounded-full w-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
            </div>
          )}
        </Paper>

        <Paper elevation={1} className="flex flex-row justify-between p-2 mt-5">
          <LoadingButton
            color="warning"
            type="button"
            loading={isSubmitting}
            variant="text"
            size="small"
            onClick={onCancel}
            disabled={isSubmitting}
            startIcon={
              <Icon
                icon="line-md:menu-to-close-alt-transition"
                width={15}
                height={15}
              />
            }
          >
            Cancel
          </LoadingButton>
          <LoadingButton
            type="submit"
            loading={isSubmitting}
            disabled={
              isSubmitting ||
              !(
                session &&
                session.data &&
                session.data.user &&
                session.data.user.id
              )
            }
            variant="contained"
            startIcon={<Icon icon="line-md:upload-loop" />}
          >
            Upload
          </LoadingButton>
        </Paper>
      </form>
    </div>
  );
}
