"use client";
// @ts-nocheck
import Button from "@mui/material/Button";
import { useState } from "react";
import { Control, Controller, useForm } from "react-hook-form";
import { MediaType } from "@/app/core/models/schemas";
import { Drawer, Paper } from "@mui/material";
import { ImageCard, Media } from "../../media/page";

type Props = {
    name: string;
    control: Control<any>;
    label?: string;
    error?: string;
  };
  
  export const MediaSelector = ({ name, control, label, error }: Props) => {
  
    const [pageState, setPageState] = useState<{
      mediaDrawer: { isOpen: boolean };
      data: MediaType | null;
    }>({
      mediaDrawer: {
        isOpen: false
      },
      data: null
    });
  
    const toggleDrawer = () => {
      setPageState((prev) => ({
        ...prev,
        mediaDrawer: { ...prev.mediaDrawer, isOpen: !prev.mediaDrawer.isOpen }
      }));
    }
  
    const handleMediaSelect = (media: MediaType, onChangeCallBack: any) => {
      setPageState((prev) => ({...prev, data: media, mediaDrawer: { ...prev.mediaDrawer, isOpen: false }}))
      onChangeCallBack(media.id); // ✅ updates form value
    }
  
  
    return (
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value } }) => (
          <>
            <Paper variant="elevation" elevation={2} className="flex flex-col p-2">
              <div className="flex flex-row items-center justify-between">
                <div>{label && <label>{label}</label>}</div>
                <div>
  
                  {
                    !value && (
                      <Button
                        onClick={toggleDrawer}
                        variant="text"
                        size="small"
                        color="success"
                      >
                        Select
                      </Button>
                    )
                  }
  
                  {
                    value && (
                      <Button
                        onClick={toggleDrawer}
                        variant="text"
                        size="small"
                        color="warning"
                      >
                        Change
                      </Button>
                    )
                  }
                  
                </div>
              </div>
              <div className="mt-2">
                {value ? (
                  <>
                    {pageState.data && (
                      //<img src={pageState.data.imageURL} alt="Selected" style={{ height: 60 }} />
                      <ImageCard img={pageState.data} />
                    )}
                    {!pageState.data && (
                      <span className="text-warning text-sm">Image Selected But No Preview </span>
                    )}
                  </>
                ) : (
                  <span className="text-gray-500 text-sm">No image selected</span>
                )}
              </div>
              {error && <p style={{ color: "red", marginTop: "4px" }}>{error}</p>}
            </Paper>
  
            <Drawer anchor="right" open={pageState.mediaDrawer.isOpen} onClose={toggleDrawer}>
              <div className="p-4">
                <Media
                  isInDrawer={true}
                  onCancel={toggleDrawer}
                  onSelect={(media) => handleMediaSelect(media, onChange)}
                  selectedId={value}
                />
              </div>
            </Drawer>
          </>
        )}
      />
    );
  };