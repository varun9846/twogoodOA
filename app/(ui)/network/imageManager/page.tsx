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
  Skeleton,
  Typography
} from "@mui/material";
import { Icon } from "@iconify/react/dist/iconify.js";
import UploadMediaForm from "./forms/UploadMediaForm";
import { queryAll } from "../../_api/imageManager";

// const mockImages1 = [
//   {
//     id: "cma2ank7q0003h6pmnzev0gdv",
//     imageURL:
//       "http://localhost:3000/images/uploads/cma2ank7q0003h6pmnzev0gdv_Screenshot 2025-04-29 111216.png",
//     imageName: "Khoula Screenshot",
//     dimension: "1318x790",
//     uploadAt: "2025-04-29T09:17:41.269Z",
//     size: 454667,
//     User: {
//       name: "Salman",
//       email: "salman@gmail.com",
//       organization: "simpra"
//     }
//   },
//   {
//     id: "cma2an1830001h6pma7nfqjlc",
//     imageURL:
//       "http://localhost:3000/images/uploads/cma2an1830001h6pma7nfqjlc_Screenshot 2025-04-20 131243.png",
//     imageName: "VSG Stats some more text inside name to simulate ",
//     dimension: "627x296",
//     uploadAt: "2025-04-29T09:17:16.646Z",
//     size: 30783,
//     User: {
//       name: "Salman",
//       email: "salman@gmail.com",
//       organization: "simpra"
//     }
//   },
//   {
//     id: "cma2787qp0001111bbruhr1vk",
//     imageURL:
//       "http://localhost:3000/images/uploads/cma2787qp0001111bbruhr1vk_Simpra Logo.png",
//     imageName: "Test image 1",
//     dimension: "75x78",
//     uploadAt: "2025-04-29T07:41:46.409Z",
//     size: 8543,
//     User: {
//       name: "Salman",
//       email: "salman@gmail.com",
//       organization: "simpra"
//     }
//   }
// ];

// const mockImages = [
//   ...mockImages1,
//   ...mockImages1,
//   ...mockImages1,
//   ...mockImages1,
//   ...mockImages1,
//   ...mockImages1,
//   ...mockImages1
// ];

const ImageCard = ({ img }) => {
  // const [isLoading, setIsLoading] = useState(true);

  return (
    <div>
      {/* {isLoading && (
        <Skeleton
          variant="rectangular"
          width={200 + Math.random() * 100}
          height={200 + Math.random() * 100}
          className="rounded-t-xl"
        />
      )} */}
      <Card className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 z-10 transform hover:scale-105 hover:z-20 cursor-pointer ">
        {/* Skeleton Placeholder */}

        {/* Actual Image */}
        <img
          src={img.imageURL}
          alt={img.imageName}
          className={`w-full h-auto object-cover rounded-t-xl transition-opacity duration-300`}
          // onLoad={() => setIsLoading(false)}
        />

        {/* Overlay (background only) */}
        <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 rounded-xl shadow-lg" />

        {/* Buttons (on top of overlay) */}
        <div className="absolute inset-0 flex flex-row items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <Button
            startIcon={
              <Icon icon="lets-icons:view-duotone" width={20} height={20} />
            }
            variant="contained"
            size="small"
            color="primary"
            className="bg-white text-black hover:bg-gray-200"
          >
            Preview
          </Button>
          <Button
            startIcon={
              <Icon
                icon="fluent:select-all-on-16-filled"
                width={20}
                height={20}
              />
            }
            variant="contained"
            size="small"
            color="primary"
            className="bg-white text-black hover:bg-gray-200"
          >
            Select
          </Button>
        </div>

        {/* Card Content */}
        <CardContent className="!p-2 z-30 relative">
          <Typography
            variant="h6"
            className="text-gray-900 dark:text-white !text-[12px] break-words !p-0"
          >
            {img.imageName}
          </Typography>
          <Typography
            variant="caption"
            className="text-gray-600 dark:text-gray-300 !text-[10px]"
          >
            {img.User.name} – {img.User.organization}
          </Typography>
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
    </div>
  );
};

export default function Page() {
  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1
  };
  const [pageState, setPageState] = useState({
    isLoading: false,
    data: [],
    total: 0,
    page: 0,
    pageSize: 10,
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
        data: data.list,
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
      <DefaultLayout>
        <div className="px-2">
          <Breadcrumb />
          <div className="flex flex-row items-center justify-between pb-3">
            <div>
              <h1 className="text-title-lg font-bold"> Media Management </h1>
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
          </div>
        </div>
        <Box className="p-4 max-w-screen-xl mx-auto">
          <Masonry columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} spacing={1}>
            {!pageState.isLoading &&
              pageState.data &&
              pageState.data.map((img, index) => (
                <ImageCard key={img.id + index} img={img} />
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
      </DefaultLayout>
    </>
  );
}
