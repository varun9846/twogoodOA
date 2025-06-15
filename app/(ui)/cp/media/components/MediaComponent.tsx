"use client";
import React, { useEffect, useMemo, useState } from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { LoadingButton, Masonry } from "@mui/lab";
import {
  Box,
  Button,
  Card,
  CardContent,
  Drawer,
  IconButton,
  Paper,
  Skeleton,
  Typography
} from "@mui/material";
import { Icon } from "@iconify/react/dist/iconify.js";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { MediaType } from "../../../../core/models/schemas";
import { queryAll } from "../../../_api/imageManager";
import ImageCard from "./ImageCard";
import UploadMediaForm from "../forms/UploadMediaForm";

type MediaProps = {
  onSelect?: (img: MediaType) => void;
  isInDrawer?: boolean, 
  onCancel?:() => void,
  selectedId?: string
};

function MediaComponent({ isInDrawer=false, onCancel=null, onSelect=null, selectedId= null }: MediaProps) {
  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1
  };
  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [] as Array<MediaType>,
    total: 0,
    page: 0,
    pageSize: 100,
    keyword: "",
    isUploadForm: false,
    previewIndex: -1
  });

  useEffect(() => {
    loadData();
  }, [pageState.page, pageState.pageSize]);

  const loadData = async (req = pageState) => {
    setPageState((old) => ({
      ...old,
      isLoading: true
    }));
    let data = await queryAll({
      page: req.page,
      pageSize: req.pageSize,
      keyword: req.keyword || ""
    });
    if (data && data.list && data.total) {
      setPageState((old) => ({
        ...old,
        isLoading: false,
        data: data.list as Array<MediaType>,
        total: data.total
      }));
    } else {
      setPageState((old) => ({
        ...old,
        isLoading: false,
        data: [],
        total: 0
      }));
    }
  };

  return (
    <>
      <Box className="max-w-screen-xl mx-auto">
        <div className="px-1 mb-5">
          <Paper elevation={2} className="flex flex-row items-center justify-between px-3 py-1">
            {
              isInDrawer && onCancel && (
                <div>
                  <LoadingButton
                    type="button"
                    loading={pageState.isLoading}
                    disabled={pageState.isLoading}
                    variant="text"
                    size="small"
                    startIcon={<Icon icon="ic:round-arrow-back-ios-new" />}
                    onClick={onCancel}
                    color="warning"
                  >
                    Back
                  </LoadingButton>
                </div>
              )
            }

            <div >
              <h1 className="text-title-sm flex flex-row gap-2 items-center justify-center"> <Icon icon="ic:baseline-perm-media"/> Media </h1>
            </div>
            <div>
              <LoadingButton
                type="button"
                loading={pageState.isLoading}
                disabled={pageState.isLoading}
                variant="contained"
                size="small"
                startIcon={<Icon icon="iconoir:media-image-plus" />}
                onClick={() => {
                  setPageState((prev) => ({ ...prev, isUploadForm: true }));
                }}
              >
                Upload Media
              </LoadingButton>
            </div>
          </Paper>
        </div>
        <Masonry columns={{ xs: 2, sm: 3, md: 4, lg: 5 }} spacing={1}>
          {!pageState.isLoading &&
            pageState.data &&
            pageState.data.map((img, index) => (
              <ImageCard
                key={img.id + index} 
                img={img}
                onSelect={onSelect}
                isSelected={img.id == selectedId}
              />
            ))}

          {(pageState.isLoading || !pageState.data) &&
            Array.from({ length: 20 }).map((_, i) => (
              <Skeleton
                key={i}
                variant="rounded"
                height={200 + Math.random() * 100}
                animation="wave"
              />
            ))}
        </Masonry>
      </Box>
      <Drawer anchor="bottom" open={pageState.isUploadForm}>
        <UploadMediaForm
          onCancel={() => {
            setPageState((prev) => ({ ...prev, isUploadForm: false }));
          }}
          onSubmit={(d) => {
            setPageState((prev) => ({ ...prev, isUploadForm: false }));
            loadData();
          }}
        />
      </Drawer>
    </>
  );
}

export default MediaComponent;