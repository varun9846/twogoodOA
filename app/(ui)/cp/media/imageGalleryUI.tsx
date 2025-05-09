import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Button } from "@mui/material";

const mockImages = [
  {
    id: "cma2ank7q0003h6pmnzev0gdv",
    imageURL:
      "http://localhost:3000/images/uploads/cma2ank7q0003h6pmnzev0gdv_Screenshot 2025-04-29 111216.png",
    imageName: "Khoula Screenshot",
    dimension: "1318x790",
    uploadAt: "2025-04-29T09:17:41.269Z",
    size: 454667,
    User: {
      name: "Salman",
      email: "salman@gmail.com",
      organization: "simpra"
    }
  },
  {
    id: "cma2an1830001h6pma7nfqjlc",
    imageURL:
      "http://localhost:3000/images/uploads/cma2an1830001h6pma7nfqjlc_Screenshot 2025-04-20 131243.png",
    imageName: "VSG Stats",
    dimension: "627x296",
    uploadAt: "2025-04-29T09:17:16.646Z",
    size: 30783,
    User: {
      name: "Salman",
      email: "salman@gmail.com",
      organization: "simpra"
    }
  },
  {
    id: "cma2787qp0001111bbruhr1vk",
    imageURL:
      "http://localhost:3000/images/uploads/cma2787qp0001111bbruhr1vk_Simpra Logo.png",
    imageName: "Test image 1",
    dimension: "75x78",
    uploadAt: "2025-04-29T07:41:46.409Z",
    size: 8543,
    User: {
      name: "Salman",
      email: "salman@gmail.com",
      organization: "simpra"
    }
  }
];

export default function ImageGallery() {
  const [previewIndex, setPreviewIndex] = useState(-1);

  return (
    <div className="p-4">
      {mockImages.map((img, idx) => (
        <div className="antialiased text-gray-900 dark:text-gray-100">
          <div className="bg-gray-100 dark:bg-gray-900 min-h-screen p-8 flex items-center justify-center">
            <div className="relative group bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg w-72 transition-all duration-300 hover:shadow-2xl">
              <img
                src={img.imageURL}
                alt={img.imageName}
                className="h-48 w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                <button
                  className="bg-white text-black dark:bg-gray-700 dark:text-white px-4 py-1 text-sm font-medium rounded hover:bg-gray-200 dark:hover:bg-gray-600"
                  onClick={() => setPreviewIndex(idx)}
                >
                  Preview
                </button>
                <button
                  className="bg-teal-600 text-white px-4 py-1 text-sm font-medium rounded hover:bg-teal-700"
                  onClick={() => {}}
                >
                  Select
                </button>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-teal-200 text-teal-800 dark:bg-teal-700 dark:text-teal-100 text-xs font-semibold px-2 py-0.5 rounded-full">
                    {img.User.name}
                  </span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    {img.dimension}
                  </span>
                </div>

                <h3 className="font-semibold text-md truncate mb-1">
                  {img.imageName}
                </h3>

                <div className="text-sm text-gray-600 dark:text-gray-400 flex flex-wrap items-center space-x-2">
                  <span>{(img.size / 1024).toFixed(1)} KB</span>
                  <span>
                    {new Date(img.uploadAt).toLocaleDateString("en-GB")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        // <div className="antialiased text-gray-900 ">
        //   <div className="bg-gray-200 min-h-screen p-8 flex items-center justify-center">
        //     <div className="bg-white rounded-lg overflow-hidden shadow-2xl xl:w-1/5 lg:w-1/4 md:w-1/3 sm:w-1/2">
        //       <img
        //         className="h-48 w-full object-cover object-end"
        //         src={img.imageURL}
        //         alt={img.imageName}
        //       />
        //       <div className="p-6">
        //         <div className="flex items-baseline">
        //           <span className="inline-block bg-teal-200 text-teal-800 py-1 px-4 text-xs rounded-full uppercase font-semibold tracking-wide">
        //             {img.User.name}
        //           </span>
        //           <div className="ml-2 text-gray-600 text-xs uppercase font-semibold tracking-wide">
        //             {img.dimension}
        //           </div>
        //         </div>
        //         <h4 className="mt-2 font-semibold text-lg leading-tight truncate">
        //           {img.imageName}
        //         </h4>

        //         <div className="mt-1">
        //           <span>{(img.size / 1024).toFixed(1)}</span>
        //           <span className="text-gray-600 text-sm"> KB </span>
        //           <span className="ml-2 text-gray-600 text-sm">
        //             {new Date(img.uploadAt).toLocaleDateString("en-GB")}
        //           </span>
        //         </div>
        //       </div>
        //     </div>
        //   </div>
        // </div>

        // <div
        //   key={img.id}
        //   className="relative border rounded-lg overflow-hidden shadow hover:shadow-lg transition-all duration-200 group bg-white"
        //   style={{ width: "100%", aspectRatio: "4 / 3" }}
        // >
        //   <img
        //     src={img.imageURL}
        //     alt={img.imageName}
        //     className="object-cover w-full h-48"
        //   />
        //   <div className="p-2 text-sm">
        //     <p className="font-semibold">{img.imageName}</p>
        //     <p className="text-gray-500">
        //       {img.dimension} • {(img.size / 1024).toFixed(1)} KB
        //     </p>
        //     <p className="text-gray-400 text-xs">
        //       {new Date(img.uploadAt).toLocaleDateString("en-GB")}
        //     </p>
        //     <p className="text-gray-600 text-xs mt-1">
        //       {img.User.name} • {img.User.organization}
        //     </p>
        //   </div>

        //   <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        //     <Button
        //       variant="contained"
        //       size="small"
        //       onClick={() => setPreviewIndex(idx)}
        //     >
        //       Preview
        //     </Button>
        //     <Button variant="outlined" size="small" color="inherit">
        //       Select
        //     </Button>
        //   </div>
        // </div>
      ))}

      <Lightbox
        open={previewIndex !== -1}
        close={() => setPreviewIndex(-1)}
        index={previewIndex}
        slides={mockImages.map((img) => ({ src: img.imageURL }))}
      />
    </div>
  );
}
