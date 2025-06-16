"use client";
import React, { use, useEffect, useState } from "react";
import { Control, Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  VlanCreateType,
  VlanCreateSchema,
  SiteSchemaType,
  SiteSchema,
} from "@/app/core/models/schemas";
import {
  Button,
  Drawer,
  FormControl,
  FormControlLabel,
  Paper,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import { CaptivePortal } from "@prisma/client";
import { CPCard } from "@/app/(ui)/cp/componenets/CPCard";
import { CaptivePortalListing } from "@/app/(ui)/cp/componenets/CaptivePortalListing";

const Form = ({ onCancel, onSubmit, editRow = {} as SiteSchemaType }) => {
  const [isSubmitting, setIsSubmmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SiteSchemaType>({
    resolver: zodResolver(SiteSchema),
    defaultValues: {
      name: (editRow && editRow.id && editRow.name) || "",
      customer: (editRow && editRow.id && editRow.customer) || "",
      isActive: (editRow && editRow.id && editRow.isActive) || false,
      description: (editRow && editRow.id && editRow.description) || "",
      GPSCoordinates: (editRow && editRow.id && editRow.GPSCoordinates) || "",
      isCore: (editRow && editRow.id && editRow.isCore) || false,
      isDefault: (editRow && editRow.id && editRow.isDefault) || false,
      password: (editRow && editRow.id && editRow.password) || "",
      siteToken: (editRow && editRow.id && editRow.siteToken) || "",
      url: (editRow && editRow.id && editRow.url) || "",
    },
  });

  const submitData = async (d) => {
    setIsSubmmitting(true);
    let reqData = { ...d };
    if (editRow && editRow.id) {
      reqData.id = editRow.id;
    }
    console.log(d);
    await onSubmit(reqData);
    setIsSubmmitting(false);
  };

  const proccess = async (data: VlanCreateType) => {
    submitData(data);
  };

  useEffect(() => {
    console.log("Errors", errors);
  }, [errors]);

  return (
    <div className="w-screen flex flex-1 flex-col justify-center items-center">
      <form onSubmit={handleSubmit(proccess)}>
        <Paper className="flex-1 flex flex-col justify-center w-screen max-w-screen-md">
          <Paper className="p-2 py-4">
            {editRow && editRow.id && (
              <Typography variant="body1">
                Editing Site
                {/* {editRow?.vlan} */}
              </Typography>
            )}
            {(!editRow || !editRow.id) && (
              <Typography variant="body1">Creating New Site</Typography>
            )}
          </Paper>
          <div className="flex flex-row justify-center">
            <div className=" flex-1">
              <div className=" flex flex-col p-2 mt-5 ">
                <div className="grid grid-cols-2 gap-3">
                  <TextField
                    label="Site Name"
                    fullWidth
                    variant="filled"
                    {...register("name")}
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />

                  <TextField
                    label="Site Belongs To"
                    fullWidth
                    variant="filled"
                    {...register("customer")}
                    error={!!errors.customer}
                    helperText={errors.customer?.message}
                  />

                  <TextField
                    label="URL"
                    fullWidth
                    variant="filled"
                    {...register("url")}
                    error={!!errors.url}
                    helperText={errors.url?.message}
                  />

                  <TextField
                    label="Password"
                    fullWidth
                    variant="filled"
                    {...register("password")}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                  />

                  <TextField
                    label="Site Token"
                    fullWidth
                    variant="filled"
                    {...register("siteToken")}
                    error={!!errors.siteToken}
                    helperText={errors.siteToken?.message}
                  />

                  <TextField
                    label="GPS Coordinates"
                    fullWidth
                    variant="filled"
                    {...register("GPSCoordinates")}
                    error={!!errors.GPSCoordinates}
                    helperText={errors.GPSCoordinates?.message}
                  />
                </div>
                <div className="grid grid-cols-3 gap-3 mt-3">
                  <Controller
                    control={control}
                    name="isCore"
                    render={({ field }) => (
                      <Paper className="p-2">
                        <label
                          id="accessCodeToggle"
                          className="text-sm flex items-center gap-1"
                        >
                          {field.value ? (
                            <Icon icon="openmoji:check-mark" />
                          ) : (
                            <>
                              <Icon icon="openmoji:cross-mark" />
                            </>
                          )}
                          Is Deployed At Core
                        </label>
                        <RadioGroup
                          row
                          value={field.value.toString()} // must be "true"/"false" for MUI
                          onChange={(e) =>
                            field.onChange(e.target.value === "true")
                          }
                        >
                          <FormControlLabel
                            value="false"
                            control={<Radio size="small" />}
                            label="No"
                          />
                          <FormControlLabel
                            value="true"
                            control={<Radio size="small" />}
                            label="Yes"
                          />
                        </RadioGroup>
                        {errors.isCore && (
                          <Typography fontSize={12} style={{ color: "red" }}>
                            Required
                          </Typography>
                        )}
                      </Paper>
                    )}
                  />

                  <Controller
                    control={control}
                    name="isDefault"
                    render={({ field }) => (
                      <Paper className="p-2">
                        <label
                          id="accessCodeToggle"
                          className="text-sm flex items-center gap-1"
                        >
                          {field.value ? (
                            <Icon icon="openmoji:check-mark" />
                          ) : (
                            <>
                              <Icon icon="openmoji:cross-mark" />
                            </>
                          )}
                          Yes if Site is Default
                        </label>
                        <RadioGroup
                          row
                          value={field.value.toString()} // must be "true"/"false" for MUI
                          onChange={(e) =>
                            field.onChange(e.target.value === "true")
                          }
                        >
                          <FormControlLabel
                            value="false"
                            control={<Radio size="small" />}
                            label="No"
                          />
                          <FormControlLabel
                            value="true"
                            control={<Radio size="small" />}
                            label="Yes"
                          />
                        </RadioGroup>
                        {errors.isDefault && (
                          <Typography fontSize={12} style={{ color: "red" }}>
                            Required
                          </Typography>
                        )}
                      </Paper>
                    )}
                  />

                  <Controller
                    control={control}
                    name="isActive"
                    render={({ field }) => (
                      <Paper className="p-2">
                        <label
                          id="accessCodeToggle"
                          className="text-sm flex items-center gap-1"
                        >
                          {field.value ? (
                            <Icon icon="openmoji:check-mark" />
                          ) : (
                            <>
                              <Icon icon="openmoji:cross-mark" />
                            </>
                          )}
                          Is Site Active
                        </label>
                        <RadioGroup
                          row
                          value={field.value.toString()} // must be "true"/"false" for MUI
                          onChange={(e) =>
                            field.onChange(e.target.value === "true")
                          }
                        >
                          <FormControlLabel
                            value="false"
                            control={<Radio size="small" />}
                            label="Offline"
                          />
                          <FormControlLabel
                            value="true"
                            control={<Radio size="small" />}
                            label="Active"
                          />
                        </RadioGroup>
                        {errors.isActive && (
                          <Typography fontSize={12} style={{ color: "red" }}>
                            Required
                          </Typography>
                        )}
                      </Paper>
                    )}
                  />
                </div>
                <div className="mt-3 flex gap-3 flex-col">
                  <TextField
                    label="Description"
                    fullWidth
                    variant="filled"
                    {...register("description")}
                    error={!!errors.description}
                    helperText={errors.description?.message}
                    multiline
                    rows={4}
                  />
                </div>
                <Paper
                  elevation={10}
                  className="flex flex-row justify-between p-2 py-4 mt-5"
                >
                  <LoadingButton
                    color="warning"
                    type="button"
                    loading={isSubmitting}
                    variant="text"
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
                    disabled={isSubmitting}
                    variant="contained"
                    startIcon={<Icon icon="line-md:upload-loop" />}
                  >
                    Submit
                  </LoadingButton>
                </Paper>
              </div>
            </div>
          </div>
        </Paper>
      </form>
    </div>
  );
};

export default Form;

type Props = {
  name?: string;
  control?: Control<any>;
  error?: any;
};

export const CaptivePortalSelector = ({ name, control, error }: Props) => {
  const [pageState, setPageState] = useState({
    drawer: { isOpen: false },
  });

  const toggleDrawer = () => {
    setPageState((prev) => ({
      ...prev,
      drawer: { isOpen: !prev.drawer.isOpen },
    }));
  };

  const handleSelect = (cp: CaptivePortal, onChangeCallBack: any) => {
    toggleDrawer();
    onChangeCallBack(cp); // pass full Media
  };

  // Controlled via react-hook-form
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value } }) => (
        <>
          <Paper
            variant="elevation"
            elevation={4}
            className="flex-1 flex flex-col p-2"
          >
            <div className="flex flex-row items-center justify-between text-sm">
              <div>Captive Portal</div>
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
                <CPCard
                  showVlans={false}
                  isSelected={false}
                  cp={value}
                  onClick={() => {}}
                />
              ) : (
                <span className="text-gray-500 text-sm">
                  No Captive Portal Selected
                </span>
              )}
            </div>
            {error && <p style={{ color: "red", marginTop: "4px" }}>{error}</p>}
          </Paper>

          <Drawer
            anchor="right"
            open={pageState.drawer.isOpen}
            onClose={toggleDrawer}
          >
            <div className="p-4 max-w-screen-xl w-screen">
              <CaptivePortalListing
                disableCreate={true}
                onSelect={(cp) => {
                  handleSelect(cp, onChange);
                }}
                selectedId={value?.id}
                showVlans={false}
                onCancel={toggleDrawer}
              />
            </div>
          </Drawer>
        </>
      )}
    />
  );
};
