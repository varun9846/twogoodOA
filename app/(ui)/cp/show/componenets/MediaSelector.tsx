"use client";
// @ts-nocheck
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import { Control, Controller, useForm } from "react-hook-form";
import { MediaType } from "@/app/core/models/schemas";
import { Drawer, IconButton, Paper } from "@mui/material";
import ImageCard from "../../media/components/ImageCard";
import { values } from "lodash";
import { Icon } from "@iconify/react/dist/iconify.js";
import MediaComponent from "../../media/components/MediaComponent";

type Props = {
  name?: string;
  control?: Control<any>;
  label?: string;
  error?: any;
  sliderSelector?: boolean;
  onRemove?: () => void;
  value?: MediaType; // used in uncontrolled mode
  onChange?: (newId: MediaType) => void; // used in uncontrolled mode
};

export const MediaSelector = ({
  name,
  control,
  label,
  error,
  sliderSelector,
  onRemove,
  value,
  onChange
}: Props) => {
  const [pageState, setPageState] = useState({
    mediaDrawer: { isOpen: false }
  });

  const toggleDrawer = () => {
    setPageState((prev) => ({
      ...prev,
      mediaDrawer: { isOpen: !prev.mediaDrawer.isOpen }
    }));
  };

  const handleMediaSelect = (media: MediaType, onChangeCallBack: any) => {
    toggleDrawer();
    onChangeCallBack(media); // pass full Media
  };

  const renderContent = (
    value: MediaType,
    onChange: (val: MediaType) => void
  ) => (
    <>
      <Paper variant="elevation" elevation={4} className="flex flex-col p-2">
        <div className="flex flex-row items-center justify-between text-sm">
          {onRemove && (
            <IconButton onClick={onRemove} size="small" color="error">
              <Icon icon="lets-icons:remove-fill" width="24" height="24" />
            </IconButton>
          )}
          <div>{label && <label>{label}</label>}</div>
          <Button
            onClick={toggleDrawer}
            variant="contained"
            size="small"
            startIcon={<Icon icon="codex:picture" />}
            color={value ? "warning" : "primary"}
          >
            {value ? "Change" : "Select"}
          </Button>
        </div>
        <div className="mt-2">
          {value ? (
            <ImageCard img={value} />
          ) : (
            <span className="text-gray-500 text-sm">No image selected</span>
          )}
        </div>
        {error && <p style={{ color: "red", marginTop: "4px" }}>{error}</p>}
      </Paper>

      <Drawer
        anchor="right"
        open={pageState.mediaDrawer.isOpen}
        onClose={toggleDrawer}
      >
        <div className="p-4">
          <MediaComponent
            isInDrawer={true}
            onCancel={toggleDrawer}
            onSelect={(media) => handleMediaSelect(media, onChange)}
            selectedId={value?.id}
          />
        </div>
      </Drawer>
    </>
  );

  // Controlled via react-hook-form
  if (name && control) {
    return (
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value } }) =>
          renderContent(value, onChange)
        }
      />
    );
  }

  // Uncontrolled (via props)
  return renderContent(value, onChange);
};

// type Props = {
//   name: string;
//   control?: Control<any>;
//   label?: string;
//   error?: string;
//   sliderSelector?: boolean;
//   onRemove?: any;
// };

// export const MediaSelector = ({
//   name,
//   control,
//   label,
//   error,
//   sliderSelector,
//   onRemove
// }: Props) => {
//   const [pageState, setPageState] = useState<{
//     mediaDrawer: { isOpen: boolean };
//   }>({
//     mediaDrawer: {
//       isOpen: false
//     }
//   });

//   const toggleDrawer = () => {
//     setPageState((prev) => ({
//       ...prev,
//       mediaDrawer: { ...prev.mediaDrawer, isOpen: !prev.mediaDrawer.isOpen }
//     }));
//   };

//   const handleMediaSelect = (media: MediaType, onChangeCallBack: any) => {
//     setPageState((prev) => ({
//       ...prev,
//       mediaDrawer: { ...prev.mediaDrawer, isOpen: false }
//     }));
//     onChangeCallBack(media); // ✅ updates form value
//   };

//   useEffect(() => {
//     console.log("error", error);
//   }, [error]);

//   return (
//     <Controller
//       name={name}
//       control={control}
//       render={({ field: { onChange, value } }) => (
//         <>
//           <Paper
//             variant="elevation"
//             elevation={2}
//             className="flex flex-col p-2"
//           >
//             <div className="flex flex-row items-center justify-between text-sm">
//               <div>{label && <label>{label}</label>}</div>
//               <div>
//                 {!value && (
//                   <Button
//                     onClick={toggleDrawer}
//                     variant="text"
//                     size="small"
//                     color="success"
//                   >
//                     Select
//                   </Button>
//                 )}

//                 {value && (
//                   <Button
//                     onClick={toggleDrawer}
//                     variant="text"
//                     size="small"
//                     color="warning"
//                   >
//                     Change
//                   </Button>
//                 )}
//               </div>
//             </div>
//             <div className="mt-2">
//               {value ? (
//                 <>{value && <ImageCard img={value} />}</>
//               ) : (
//                 <span className="text-gray-500 text-sm">No image selected</span>
//               )}
//             </div>
//             {error && <p style={{ color: "red", marginTop: "4px" }}>{error}</p>}
//           </Paper>

//           <Drawer
//             anchor="right"
//             open={pageState.mediaDrawer.isOpen}
//             onClose={toggleDrawer}
//           >
//             <div className="p-4">
//               <Media
//                 isInDrawer={true}
//                 onCancel={toggleDrawer}
//                 onSelect={(media) => handleMediaSelect(media, onChange)}
//                 selectedId={value}
//               />
//             </div>
//           </Drawer>
//         </>
//       )}
//     />
//   );
// };
