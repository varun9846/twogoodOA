"use client";
import React, { useEffect, useState } from "react";
import { Control, Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { VlanCreateType, VlanCreateSchema } from "@/app/core/models/schemas";
import { Button, Drawer, Paper, TextField, Typography } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Icon } from "@iconify/react/dist/iconify.js";
import { CaptivePortal } from "@prisma/client";
import { CaptivePortalListing, CPCard } from "@/app/(ui)/cp/page";
import { sitesQueryAll } from "@/app/(ui)/_api/sites";
import { formatToOptions } from "@/app/core/utils/utils";
import Select from "@/app/core/components/Select";

const Form = ({ onCancel, onSubmit, editRow = {} as VlanCreateType }) => {
  const [isSubmitting, setIsSubmmitting] = useState(false);
  const [selectSiteState, setSelectSiteState] = useState({
    options: [],
    isLoading: true,
    selected: null,
  });

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm<VlanCreateType>({
    resolver: zodResolver(VlanCreateSchema),
    defaultValues: {
      ownerName: (editRow && editRow.id && editRow.ownerName) || "",
      vlan: (editRow && editRow.id && editRow.vlan) || "",
      vlanName: (editRow && editRow.id && editRow.vlanName) || "",
      description: (editRow && editRow.id && editRow.description) || "",
      GPSCoordinates: (editRow && editRow.id && editRow.GPSCoordinates) || "",
      city: (editRow && editRow.id && editRow.city) || "",
      locationType: (editRow && editRow.id && editRow.locationType) || "",
      cp: (editRow && editRow.id && editRow.cp) || null,
      site: (editRow && editRow.id && editRow.site) || null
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
    loadSites();
  }, []);

  //Sites
  const loadSites = async () => {
    const req = {
      noPagination: true,
    };
    let res = await sitesQueryAll(req);
    if (res) {
      const options = formatToOptions(res.list, {
        valueColumn: "id",
        nameColumn: "name",
        isIdWithNameLabel: false,
      });
      setSelectSiteState((old) => ({
        ...old,
        options,
        isLoading: false,
      }));
    } else {
      setSelectSiteState((old) => ({
        ...old,
        options: [],
        isLoading: false,
      }));
    }
  };

  return (
    <form
      className="flex flex-1 flex-col justify-center"
      onSubmit={handleSubmit(proccess)}
    >
      <Paper className="p-2 py-4">
        {editRow && editRow.id && (
          <Typography variant="body1">
            Editing Vlan
            {/* {editRow?.vlan} */}
          </Typography>
        )}
        {(!editRow || !editRow.id) && (
          <Typography variant="body1">Create Vlan Form</Typography>
        )}
      </Paper>
      <div className="flex flex-row justify-center mt-5">
        <div className="max-w-screen-xl flex-1">
          <div className="flex flex-row p-2 mt-5 ">
            <div className="flex flex-1 flex-col">
              <div className="grid grid-cols-2 gap-3">
                <TextField
                  label="Vlan"
                  fullWidth
                  variant="filled"
                  {...register("vlan")}
                  error={!!errors.vlan}
                  helperText={errors.vlan?.message}
                />

                <TextField
                  label="Vlan Name"
                  fullWidth
                  variant="filled"
                  {...register("vlanName")}
                  error={!!errors.vlanName}
                  helperText={errors.vlanName?.message}
                />
              </div>

              <div className="mt-3 mb-3">
                <Controller
                  control={control}
                  name="site"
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
                        Select Site (VSG)
                      </label>
                      <Select
                        value={field.value}
                        onChange={(selectedOption) => {
                          console.log("On Site change", selectedOption);
                          field.onChange(selectedOption);
                        }}
                        options={selectSiteState.options}
                        isLoading={selectSiteState.isLoading}
                        closeMenuOnSelect={true}
                      />
                      {errors.site?.message && (
                        <Typography fontSize={12} style={{ color: "red" }}>
                          Required
                        </Typography>
                      )}
                    </Paper>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <TextField
                  label="Site Name"
                  fullWidth
                  variant="filled"
                  {...register("ownerName")}
                  error={!!errors.ownerName}
                  helperText={errors.ownerName?.message}
                />

                <TextField
                  label="GPS Coordinates"
                  fullWidth
                  variant="filled"
                  {...register("GPSCoordinates")}
                  error={!!errors.GPSCoordinates}
                  helperText={errors.GPSCoordinates?.message}
                />

                <TextField
                  label="City"
                  fullWidth
                  variant="filled"
                  {...register("city")}
                  error={!!errors.city}
                  helperText={errors.city?.message}
                />
                <TextField
                  label="Location Type"
                  fullWidth
                  variant="filled"
                  {...register("locationType")}
                  error={!!errors.locationType}
                  helperText={errors.locationType?.message}
                />
              </div>
              <div className="mt-3">
                <TextField
                  label="Description"
                  fullWidth
                  variant="filled"
                  {...register("description")}
                  error={!!errors.description}
                  helperText={errors.description?.message}
                  multiline
                  rows={2}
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
            <div className="flex-[0.5] flex flex-row px-10">
              <CaptivePortalSelector
                control={control}
                error={errors.cp?.message}
                name="cp"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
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
