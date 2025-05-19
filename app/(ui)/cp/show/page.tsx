// @ts-nocheck
"use client";
import * as React from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import { Icon } from "@iconify/react";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CPSchema, CPSchemaType } from "@/app/core/models/schemas";
import { MediaSelector } from "./componenets/MediaSelector";
import { BGPicker } from "./componenets/BGPicker";
import {
  Box,
  Chip,
  CircularProgress,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  InputAdornment,
  LinearProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Modal,
  Paper,
  Radio,
  RadioGroup,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import { SliderImagesManager } from "./componenets/SliderImagesManager";
import {
  findOne,
  generateThumbnailAndStore,
  getPreviewPage,
  updateConfig,
} from "../../_api/captivePortal";

import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import ButtonBase from "@mui/material/ButtonBase";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";

import { useSearchParams, useRouter } from "next/navigation";
import { LoadingButton } from "@mui/lab";
import { CaptivePortal, CPMedia, MediaType, Status } from "@prisma/client";
import moment from "moment";
import { format } from "path";
import Select from "@/app/core/components/Select";
import { planQueryAllDB } from "../../_api/plan";
import { formatToOptions } from "@/app/core/utils/utils";
import { ColorSelector } from "./componenets/ColorSelector";

type Props = {
  cp: CaptivePortal;
  config: CPSchemaType;
};

enum PreviewPages {
  HOME = "portal",
  FAILURE = "failure",
  SUCCESS = "success",
}

const saveAndSyncStateDefaultValues = {
  isLoading: true,
  dialog: false,
  savingStatus: Status.in_progress,
  generateThumbnailStatus: Status.in_progress,
  syncStatus: Status.in_progress,
};

export function CPForm({ cp, config }: Props) {
  const route = useRouter();
  const [isSubmitting, setIsSubmmitting] = useState(false);
  const [mediaList, setMediaList] = useState({});
  const [previewState, setPreviewState] = useState({
    isLoading: true,
    htmlPage: "",
    page: "Home page",
    isFullScreen: false,
    previewPage: PreviewPages.HOME,
  });

  const [selectPlanState, setSelectPlanState] = useState({
    options: [],
    isLoading: true,
    selected: null,
  });

  const [saveAndSyncState, setSaveAndSyncState] = useState(
    saveAndSyncStateDefaultValues
  );

  const {
    register,
    handleSubmit,
    control,
    watch,
    trigger,
    getValues,
    reset,
    formState: { errors },
  } = useForm<CPSchemaType>({
    resolver: zodResolver(CPSchema),
    defaultValues: {
      ...config,
      cpId: cp.id,
    },
  });

  // Watchers
  const isUAEBlocked = useWatch({ control, name: "uae.isBlocked" });

  const isOTPEnabled = useWatch({
    control,
    name: "authMethod.isOTP",
  });
  const isCredentialsEnabled = useWatch({
    control,
    name: "authMethod.isCredentials",
  });
  const isAccessCodeEnabled = useWatch({
    control,
    name: "authMethod.isAccessCode",
  });

  const authMethod = "otp";

  const isOTPRateLimitationOTPEnabled = useWatch({
    control,
    name: "otp.rateLimitationOTP.enabled",
  });

  const isSliderEnabled = useWatch({
    control,
    name: "slider.enabled",
  });

  const texts = useWatch({
    control,
    name: "txt",
  });

  useEffect(() => {
    loadPreview();
  }, [previewState.previewPage]);

  const loadPreview = async () => {
    setPreviewState((old) => ({
      ...old,
      isLoading: true,
    }));
    let formData = getValues(); // Get validated form values
    console.log("Values ", formData);
    formData = { ...formData };
    formData.logo = formData.logo?.imageURL;
    formData.favicon = formData.favicon?.imageURL;
    if (formData.bgImage) {
      formData.bgImage = formData.bgImage?.imageURL;
    }
    if (formData.sliderImages && formData.sliderImages.length > 0) {
      formData.slider.images = formData.sliderImages.map(
        (slide) => slide?.imageURL || ""
      );
    }
    formData.sliderImages = null;

    let data = await getPreviewPage(formData, previewState.previewPage);
    if (data) {
      localStorage.setItem("previewHTML", data);
      setPreviewState((old) => ({
        ...old,
        isLoading: false,
        htmlPage: data,
        iframeKey: Date.now(), // use this to force iframe reload
      }));
    } else {
      localStorage.removeItem("previewHTML");
      setPreviewState((old) => ({
        ...old,
        isLoading: false,
        iframeKey: Date.now(),
      }));
    }
  };

  useEffect(() => {
    loadPlans();
  }, []);

  //Plan
  const loadPlans = async () => {
    const req = {
      noPagination: true,
      noUserPlan: false,
      onlyUserPlans: false,
    };
    let res = await planQueryAllDB(req);
    if (res) {
      let options = [];
      if (res.list && Array.isArray(res.list) && res.list.length > 0) {
        options = res.list.map((item) => {
          let details = null;
          if (item?.description) {
            try {
              details = JSON.parse(item.description);
            } catch (e) {
              console.log(e.message);
            }
          }
          let label = `${item.planName}`;
          if (details) {
            let download = null;
            if (details?.dl_limit == "on") {
              download = `${details.dl_bandwidth}${details.dl_bandwidth_unit}`;
              label += ` (Download ${download})`;
            }
            let upload = null;
            if (details?.up_limit == "on") {
              upload = `${details.up_bandwidth}${details.up_bandwidth_unit}`;
              label += ` (Upload ${upload})`;
            }
            let duration = null;
            if (details?.duration_limit == "on" && details?.duration_mins) {
              try {
                duration = `${details?.duration_mins / 60} hours`;
                label += ` (Duration ${duration})`;
              } catch (e) {
                console.log(e?.message);
              }
            }
          }
          return {
            value: item.planName,
            label,
            ...item,
          };
        });
      }

      setSelectPlanState({
        options: options,
        isLoading: false,
        selected: options && options[0],
      });
    } else {
      setSelectPlanState({
        options: [],
        isLoading: false,
        selected: null,
      });
    }
  };
  const handlePlanSelectChange = (selectedOption) => {
    if (selectedOption) {
      setSelectPlanState((prev) => ({
        ...prev,
        selected: selectedOption,
      }));
    }
  };

  const applyChanges = async (changes) => {
    const isValid = await trigger(); // Validate all fields
    if (isValid) {
      loadPreview();
    } else {
      ShowToast(
        "error",
        "Oops! Some fields are missing. Please fill out the form to show preview."
      );
    }
  };

  const updatePortal = async () => {
    let data = getValues();
    const resUpdateConfig = await updateConfig(data);
    if (resUpdateConfig && !resUpdateConfig.error) {
      setSaveAndSyncState((old) => ({
        ...old,
        savingStatus: Status.completed,
        syncStatus: Status.completed,
      }));
      //ShowToast("success", "Captive Portal Configuration Updated");
    } else {
      ShowToast("error", "Failed to update configuration.");
      setSaveAndSyncState((old) => ({
        ...old,
        savingStatus: Status.failed,
        syncStatus: Status.failed,
      }));
    }
  };

  const generateThumbnail = async () => {
    if (
      !previewState.htmlPage ||
      previewState.htmlPage == "" ||
      !cp ||
      !cp.id
    ) {
      ShowToast("error", "Failed to generate thumbnail (HTML or ID missing)");
      setSaveAndSyncState((old) => ({
        ...old,
        generateThumbnailStatus: Status.failed,
      }));
    }
    const res = await generateThumbnailAndStore({
      htmlContent: previewState.htmlPage,
      id: cp.id,
    });
    if (res && !res.error) {
      setSaveAndSyncState((old) => ({
        ...old,
        generateThumbnailStatus: Status.completed,
      }));
    } else {
      ShowToast("error", "Failed to generate thumbnail.");
      setSaveAndSyncState((old) => ({
        ...old,
        generateThumbnailStatus: Status.failed,
      }));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsSubmmitting(true);
    const isValid = await trigger(); // Validate all fields
    if (isValid) {
      setSaveAndSyncState({
        ...saveAndSyncStateDefaultValues,
        dialog: true,
        isLoading: true,
      });
      loadPreview();
      await updatePortal();
      await generateThumbnail();
    } else {
      ShowToast(
        "error",
        "Oops! Some fields are missing. Please fill out the form to show preview."
      );
      setSaveAndSyncState({
        ...saveAndSyncStateDefaultValues,
        dialog: false,
        isLoading: false,
      });
    }
    setSaveAndSyncState((old) => ({
      ...old,
      isLoading: false,
    }));
    setIsSubmmitting(false);
  };

  const resetForm = async (e) => {
    setIsSubmmitting(true);
    reset();
    loadPreview();
    setIsSubmmitting(false);
    ShowToast("info", "Reset Done");
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-2 p-2 transition-all duration-500">
        <div
          className={`
            bg-red-200 relative transition-all duration-500
            w-full 
            ${
              previewState.isFullScreen
                ? "!w-0 h-0 opacity-0 overflow-hidden"
                : "sm:w-2/3 opacity-100"
            }
          `}
        >
          <form
            className="flex flex-1 flex-col justify-between items-stretch"
            onSubmit={onSubmit}
          >
            <div className="flex flex-1 flex-col justify-start max-h-[calc(100vh-150px)] overflow-scroll">
              <Accordion>
                <AccordionSummary
                  expandIcon={
                    <Icon icon="ic:round-expand-more" width="24" height="24" />
                  }
                  aria-controls="panel3-content"
                  id="panel3-header"
                >
                  <Typography component="span">Details</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <TextField
                        label={"ID"}
                        fullWidth
                        variant="standard"
                        value={cp.id}
                        disabled
                      />
                      <TextField
                        label={"Name"}
                        fullWidth
                        variant="standard"
                        value={cp.name}
                        disabled
                      />
                      <TextField
                        label={"Customer"}
                        fullWidth
                        variant="standard"
                        value={cp.customer}
                        disabled
                      />
                      <TextField
                        label={"Template"}
                        fullWidth
                        variant="standard"
                        value={cp.template}
                        disabled
                      />
                      <TextField
                        label={"Created At"}
                        fullWidth
                        variant="standard"
                        value={moment(cp.createdAt).format(
                          "dddd, MMMM Do YYYY, h:mm:ss a"
                        )}
                        disabled
                      />
                    </div>
                    <TextField
                      label={"Description"}
                      fullWidth
                      multiline
                      rows={5}
                      variant="standard"
                      value={cp.description}
                      disabled
                    />
                    <div className="mt-5">
                      <VlanTable vlans={cp.vlans} />
                    </div>
                  </div>
                </AccordionDetails>
              </Accordion>
              <Accordion defaultExpanded>
                <AccordionSummary
                  expandIcon={
                    <Icon
                      icon="ic:round-expand-more"
                      width="24"
                      height="24"
                      // color={"white"}
                    />
                  }
                  aria-controls="panel1-content"
                  id="panel1-header"
                  // className="!bg-rose-800 !text-white"
                >
                  <Typography component="span">General Settings</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <MediaSelector
                        name="logo"
                        label="Logo Image"
                        control={control}
                        error={errors.logo?.message}
                      />

                      <MediaSelector
                        name="favicon"
                        label="Site Favicon"
                        control={control}
                        error={errors.favicon?.message}
                      />

                      <BGPicker
                        BGType={{
                          name: "bgType",
                          label: "BG Type",
                          error: errors.bgType?.message,
                        }}
                        BGColor={{
                          name: "bgColor",
                          label: "BG Color",
                          error: errors.bgColor?.message,
                        }}
                        BGImage={{
                          name: "bgImage",
                          label: "BG Image",
                          error: errors.bgImage?.message,
                        }}
                        control={control}
                      />
                    </div>
                    <div className="flex flex-row justify-stretch items-stretch gap-5">
                      <ColorSelector
                        name={"btnColor"}
                        control={control}
                        label={"Buttons Color"}
                        error={errors.btnColor?.message}
                      />
                      <ColorSelector
                        name={"btnTexttColor"}
                        control={control}
                        label={"Buttons Text/Fond Color"}
                        error={errors.btnTexttColor?.message}
                      />
                    </div>
                    <Paper variant="outlined" className="p-2 flex flex-col">
                      <label
                        id="plan"
                        className="text-sm flex items-center gap-1"
                      >
                        Plan
                      </label>
                      <Controller
                        control={control}
                        name="plan"
                        render={({ field }) => (
                          <Select
                            value={field.value}
                            onChange={(selectedOption) => {
                              if (selectedOption) {
                                field.onChange(selectedOption);
                              }
                            }}
                            options={selectPlanState.options}
                            isLoading={selectPlanState.isLoading}
                            placeholder={"Plan"}
                          />
                        )}
                      />
                      {errors.plan && (
                        <Typography fontSize={12} style={{ color: "red" }}>
                          Required
                        </Typography>
                      )}
                    </Paper>
                    <Paper variant="outlined" className="p-2">
                      <FormControl size="small">
                        <label
                          id="UAEAccessToggle"
                          className="text-sm flex items-center gap-1"
                        >
                          {isUAEBlocked ? (
                            <Icon icon="heroicons:lock-closed-solid" />
                          ) : (
                            <>
                              <Icon icon="heroicons:lock-open-solid" />
                            </>
                          )}
                          UAE Access
                        </label>

                        <Controller
                          control={control}
                          name="uae.isBlocked"
                          render={({ field }) => (
                            <RadioGroup
                              row
                              value={field.value.toString()} // must be "true"/"false" for MUI
                              onChange={(e) =>
                                field.onChange(e.target.value === "true")
                              }
                            >
                              <FormControlLabel
                                value="true"
                                control={<Radio size="small" />}
                                label="Blocked"
                              />
                              <FormControlLabel
                                value="false"
                                control={<Radio size="small" />}
                                label="Allowed"
                              />
                            </RadioGroup>
                          )}
                        />
                        {errors.uae?.isBlocked && (
                          <Typography fontSize={12} style={{ color: "red" }}>
                            Required
                          </Typography>
                        )}
                      </FormControl>
                    </Paper>
                    <Paper variant="outlined" className="p-2">
                      <FormControl>
                        <label
                          id="accessCodeToggle"
                          className="text-sm flex items-center gap-1"
                        >
                          {isSliderEnabled ? (
                            <Icon icon="openmoji:check-mark" />
                          ) : (
                            <>
                              <Icon icon="openmoji:cross-mark" />
                            </>
                          )}
                          Slider Status
                        </label>

                        <Controller
                          control={control}
                          name="slider.enabled"
                          render={({ field }) => (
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
                                label="Disabled"
                              />
                              <FormControlLabel
                                value="true"
                                control={<Radio size="small" />}
                                label="Enabled"
                              />
                            </RadioGroup>
                          )}
                        />
                        {errors.slider?.enabled && (
                          <Typography fontSize={12} style={{ color: "red" }}>
                            Required
                          </Typography>
                        )}
                      </FormControl>
                    </Paper>
                  </div>
                </AccordionDetails>
              </Accordion>
              <Accordion>
                <AccordionSummary
                  expandIcon={
                    <Icon icon="ic:round-expand-more" width="24" height="24" />
                  }
                  aria-controls="panel3-content"
                  id="panel3-header"
                >
                  <Typography component="span">
                    Authentication Methods
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <div className="flex flex-col gap-2">
                    <Paper variant="outlined" className="p-2">
                      <FormControl>
                        <label
                          id="OTPToggle"
                          className="text-sm flex items-center gap-1"
                        >
                          {isOTPEnabled ? (
                            <Icon icon="openmoji:check-mark" />
                          ) : (
                            <>
                              <Icon icon="openmoji:cross-mark" />
                            </>
                          )}
                          OTP Based Authentication
                        </label>

                        <Controller
                          control={control}
                          name="authMethod.isOTP"
                          render={({ field }) => (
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
                                label="Disabled"
                              />
                              <FormControlLabel
                                value="true"
                                control={<Radio size="small" />}
                                label="Enabled"
                              />
                            </RadioGroup>
                          )}
                        />
                        {errors.authMethod?.isOTP && (
                          <Typography fontSize={12} style={{ color: "red" }}>
                            Required
                          </Typography>
                        )}
                      </FormControl>
                      {isOTPEnabled && (
                        <Paper variant="outlined" className="p-2">
                          <label className="text-sm"> OTP Authetication </label>

                          <div className="flex flex-col m-2 mt-3 gap-4">
                            <TextField
                              label="OTP Length"
                              fullWidth
                              variant="outlined"
                              type="number"
                              size="small"
                              {...register("otp.otpLength", {
                                valueAsNumber: true,
                              })}
                              error={!!errors.otp?.otpLength}
                              helperText={errors.otp?.otpLength?.message}
                              inputProps={{
                                min: 3,
                                max: 10,
                              }}
                            />

                            <Paper
                              variant="outlined"
                              className="p-2 flex flex-col gap-2"
                            >
                              <FormControl>
                                <label
                                  id="accessCodeToggle"
                                  className="text-sm flex items-center gap-1"
                                >
                                  {isOTPRateLimitationOTPEnabled ? (
                                    <Icon icon="openmoji:check-mark" />
                                  ) : (
                                    <>
                                      <Icon icon="openmoji:cross-mark" />
                                    </>
                                  )}
                                  OTP Rate Limitation
                                </label>

                                <Controller
                                  control={control}
                                  name="otp.rateLimitationOTP.enabled"
                                  render={({ field }) => (
                                    <RadioGroup
                                      row
                                      value={field.value.toString()} // must be "true"/"false" for MUI
                                      onChange={(e) =>
                                        field.onChange(
                                          e.target.value === "true"
                                        )
                                      }
                                    >
                                      <FormControlLabel
                                        value="false"
                                        control={<Radio size="small" />}
                                        label="Disabled"
                                      />
                                      <FormControlLabel
                                        value="true"
                                        control={<Radio size="small" />}
                                        label="Enabled"
                                      />
                                    </RadioGroup>
                                  )}
                                />
                                {errors.otp?.rateLimitationOTP?.enabled && (
                                  <Typography
                                    fontSize={12}
                                    style={{ color: "red" }}
                                  >
                                    Required
                                  </Typography>
                                )}
                              </FormControl>

                              {isOTPRateLimitationOTPEnabled && (
                                <TextField
                                  label="Cooldown Seconds"
                                  fullWidth
                                  variant="outlined"
                                  type="number"
                                  size="small"
                                  {...register(
                                    "otp.rateLimitationOTP.cooldownSeconds",
                                    {
                                      valueAsNumber: true,
                                    }
                                  )}
                                  error={
                                    !!errors.otp?.rateLimitationOTP
                                      .cooldownSeconds
                                  }
                                  helperText={
                                    errors.otp?.rateLimitationOTP
                                      ?.cooldownSeconds?.message
                                  }
                                  InputProps={{
                                    endAdornment: (
                                      <InputAdornment position="end">
                                        Seconds
                                      </InputAdornment>
                                    ),
                                    inputProps: {
                                      min: 10,
                                    },
                                  }}
                                />
                              )}
                            </Paper>
                          </div>
                        </Paper>
                      )}
                    </Paper>
                    <Paper variant="outlined" className="p-2">
                      <FormControl>
                        <label
                          id="credentialsToggle"
                          className="text-sm flex items-center gap-1"
                        >
                          {isCredentialsEnabled ? (
                            <Icon icon="openmoji:check-mark" />
                          ) : (
                            <>
                              <Icon icon="openmoji:cross-mark" />
                            </>
                          )}
                          Username/Password Based Authentication
                        </label>

                        <Controller
                          control={control}
                          name="authMethod.isCredentials"
                          render={({ field }) => (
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
                                label="Disabled"
                              />
                              <FormControlLabel
                                value="true"
                                control={<Radio size="small" />}
                                label="Enabled"
                              />
                            </RadioGroup>
                          )}
                        />
                        {errors.authMethod?.isCredentials && (
                          <Typography fontSize={12} style={{ color: "red" }}>
                            Required
                          </Typography>
                        )}
                      </FormControl>
                    </Paper>
                    <Paper variant="outlined" className="p-2">
                      <FormControl>
                        <label
                          id="accessCodeToggle"
                          className="text-sm flex items-center gap-1"
                        >
                          {isAccessCodeEnabled ? (
                            <Icon icon="openmoji:check-mark" />
                          ) : (
                            <>
                              <Icon icon="openmoji:cross-mark" />
                            </>
                          )}
                          Access Code Authentication
                        </label>

                        <Controller
                          control={control}
                          name="authMethod.isAccessCode"
                          render={({ field }) => (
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
                                label="Disabled"
                              />
                              <FormControlLabel
                                value="true"
                                control={<Radio size="small" />}
                                label="Enabled"
                              />
                            </RadioGroup>
                          )}
                        />
                        {errors.authMethod?.isAccessCode && (
                          <Typography fontSize={12} style={{ color: "red" }}>
                            Required
                          </Typography>
                        )}
                      </FormControl>
                    </Paper>
                  </div>
                </AccordionDetails>
              </Accordion>
              {isSliderEnabled && (
                <Accordion>
                  <AccordionSummary
                    expandIcon={
                      <Icon
                        icon="ic:round-expand-more"
                        width="24"
                        height="24"
                      />
                    }
                    aria-controls="panel3-content"
                    id="panel3-header"
                  >
                    <Typography component="span">Slider Settings</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <div className="flex flex-col p-2 gap-4">
                      <Paper variant="outlined" className="p-2">
                        <Controller
                          name="slider.height"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              label="Slider Height"
                              fullWidth
                              variant="outlined"
                              size="small"
                              type="number"
                              value={field.value.replace("px", "")} // show numeric part only
                              onChange={(e) =>
                                field.onChange(`${e.target.value}px`)
                              } // store with px
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position="end">
                                    px
                                  </InputAdornment>
                                ),
                                inputProps: {
                                  min: 10,
                                  max: 1000,
                                },
                              }}
                              error={!!errors.slider?.height}
                              helperText={errors.slider?.height?.message}
                            />
                          )}
                        />
                      </Paper>
                      <Paper variant="outlined" className="p-2">
                        <TextField
                          label="Slider Interval"
                          fullWidth
                          variant="outlined"
                          size="small"
                          type="number"
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                Seconds
                              </InputAdornment>
                            ),
                            inputProps: {
                              min: 1,
                              max: 1000,
                            },
                          }}
                          error={!!errors.slider?.interval}
                          helperText={errors.slider?.interval?.message}
                          {...register("slider.interval", {
                            valueAsNumber: true,
                          })}
                        />
                      </Paper>
                      <Paper
                        variant="outlined"
                        className="p-2 flex flex-col gap-2"
                      >
                        <FormControl>
                          <label
                            id="sliderTouch"
                            className="text-sm flex items-center gap-1"
                          >
                            Can Slider be Touched
                          </label>

                          <Controller
                            control={control}
                            name="slider.touch"
                            render={({ field }) => (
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
                            )}
                          />
                          {errors.slider?.touch && (
                            <Typography fontSize={12} style={{ color: "red" }}>
                              Required
                            </Typography>
                          )}
                        </FormControl>
                      </Paper>
                      <SliderImagesManager
                        control={control}
                        name="sliderImages"
                        label="Slider Images"
                        error={errors.sliderImages?.message}
                      />
                    </div>
                  </AccordionDetails>
                </Accordion>
              )}
              <Accordion>
                <AccordionSummary
                  expandIcon={
                    <Icon icon="ic:round-expand-more" width="24" height="24" />
                  }
                  aria-controls="panel3-content"
                  id="panel3-header"
                >
                  <Typography component="span">Text Customization</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  {/* 5. Text Customization Tabs for English | Arabic Inputs for
                      each of the string options (can be grouped by section:
                      login, messages, OTP, etc.) Optional: rich-text editor (MUI
                      WYSIWYG) for formatting support */}
                  <table className="min-w-full table-auto rounded-md overflow-hidden">
                    <thead className="bg-fuchsia-800 text-white text-left">
                      <tr>
                        <th className="px-4 py-2 w-1/2">English</th>
                        <th className="px-4 py-2 w-1/2 text-right">العربية</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      {Object.entries(texts.eng).map(([key, engVal], index) => (
                        <tr
                          key={key}
                          className={
                            index % 2 === 0 ? "bg-white" : "bg-gray-50"
                          }
                        >
                          <td className="px-4 py-2 border-r border-gray-300">
                            <TextField
                              label={key}
                              fullWidth
                              variant="filled"
                              type="text"
                              size="medium"
                              sx={{ fontSize: "10px" }}
                              {...register(`txt.eng.${key}`)}
                              error={!!errors.txt?.eng}
                              helperText={errors.txt?.eng[key].message}
                            />
                          </td>
                          <td className="px-4 py-2 text-right">
                            <TextField
                              label={key}
                              fullWidth
                              variant="filled"
                              type="text"
                              size="medium"
                              {...register(`txt.ar.${key}`)}
                              error={!!errors.txt?.ar[key]}
                              helperText={errors.txt?.ar[key].message}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </AccordionDetails>
              </Accordion>
            </div>
            <Paper className="absolute bottom-0 left-0 w-full z-50 !rounded-2xl overflow-hidden flex flex-row justify-stretch items-stretch">
              <LoadingButton
                className="flex flex-col items-center justify-center flex-1 !py-3 gap-1"
                color="error"
                loading={isSubmitting}
                onClick={route.back}
              >
                <Icon
                  icon="famicons:chevron-back-circle-sharp"
                  height={20}
                  width={20}
                />
                Cancel
              </LoadingButton>

              <LoadingButton
                className="flex flex-col items-center justify-center flex-1 !py-3 gap-1"
                color="info"
                loading={isSubmitting}
                onClick={resetForm}
              >
                <Icon icon="line-md:backup-restore" height={20} width={20} />
                Restore
              </LoadingButton>

              <LoadingButton
                onClick={applyChanges}
                className="flex flex-col items-center justify-center flex-1 !py-3 gap-1"
                color="success"
                loading={isSubmitting || previewState.isLoading}
              >
                <Icon icon="hugeicons:property-view" height={20} width={20} />
                Apply
              </LoadingButton>

              <LoadingButton
                type="submit"
                className="flex flex-col items-center justify-center flex-1 !py-3 gap-1"
                color="primary"
                loading={isSubmitting}
              >
                <Icon icon="ic:twotone-cloud-sync" height={20} width={20} />
                Save & Sync
              </LoadingButton>
            </Paper>
          </form>
        </div>
        <div
          className={`
            transition-all duration-500 
            ${previewState.isFullScreen ? "w-full" : "sm:w-1/3"}
          `}
        >
          {/* Captive Portal Preview*/}
          {!previewState.isLoading && previewState.iframeKey ? (
            <Paper className="flex flex-col gap-0 !rounded-t-xl !shadow-[0_-4px_10px_rgba(0,0,0,0.1)]">
              <div className="flex-1 flex justify-between items-center pl-2">
                <div className="flex gap-1">
                  <PreviewPageChip
                    page={PreviewPages.HOME}
                    selectedPage={previewState.previewPage}
                    setSelectedPage={(p) =>
                      setPreviewState((o) => ({ ...o, previewPage: p }))
                    }
                  />
                  <PreviewPageChip
                    page={PreviewPages.SUCCESS}
                    selectedPage={previewState.previewPage}
                    setSelectedPage={(p) =>
                      setPreviewState((o) => ({ ...o, previewPage: p }))
                    }
                  />
                  <PreviewPageChip
                    page={PreviewPages.FAILURE}
                    selectedPage={previewState.previewPage}
                    setSelectedPage={(p) =>
                      setPreviewState((o) => ({ ...o, previewPage: p }))
                    }
                  />
                </div>
                <div>
                  <IconButton
                    onClick={() => {
                      setPreviewState((old) => ({
                        ...old,
                        isFullScreen: !old.isFullScreen,
                      }));
                    }}
                  >
                    {previewState.isFullScreen ? (
                      <Icon icon="qlementine-icons:fullscreen-exit-16" />
                    ) : (
                      <Icon icon="lucide:fullscreen" />
                    )}
                  </IconButton>
                </div>
              </div>
              <Paper className="relative w-full min-h-[calc(100vh-120px)] pt-[75%] !rounded-xl overflow-scroll">
                <iframe
                  key={previewState.iframeKey} // this forces rerender on new data
                  src="/cp/preview.html"
                  sandbox="allow-scripts allow-same-origin"
                  title="Preview"
                  className="absolute top-0 left-0 w-full h-full"
                />
              </Paper>
            </Paper>
          ) : (
            <Skeleton
              variant="rounded"
              className="relative w-full min-h-[calc(100vh-100px)] pt-[75%]"
              animation="wave"
            />
          )}
        </div>
      </div>
      <Modal
        open={saveAndSyncState.dialog}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="fixed inset-0 flex items-center justify-center px-4 z-50 bg-black bg-opacity-40">
          <Paper className="w-full max-w-screen-md p-6 rounded-xl shadow-2xl flex flex-col justify-between min-h-[250px] bg-white">
            <List className="flex-grow space-y-2">
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    <Icon icon="fluent-color:design-ideas-48" width={30} />
                  </ListItemIcon>
                  <ListItemText primary="Updating Captive Portal" />
                  <ListItemIcon>
                    {saveAndSyncState.savingStatus === Status.completed && (
                      <Icon
                        icon="lets-icons:check-fill"
                        width={30}
                        color="green"
                      />
                    )}
                    {saveAndSyncState.savingStatus === Status.in_progress && (
                      <CircularProgress size={24} />
                    )}
                    {saveAndSyncState.savingStatus === Status.failed && (
                      <Icon
                        icon="tdesign:error-triangle-filled"
                        width="20"
                        color={"#f5d905"}
                      />
                    )}
                  </ListItemIcon>
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    <Icon icon="ooui:image-layout-thumbnail" width={30} />
                  </ListItemIcon>
                  <ListItemText primary="Generating Thumbnail" />
                  <ListItemIcon>
                    {saveAndSyncState.generateThumbnailStatus ===
                      Status.completed && (
                      <Icon
                        icon="lets-icons:check-fill"
                        width={30}
                        color="green"
                      />
                    )}
                    {saveAndSyncState.generateThumbnailStatus ===
                      Status.in_progress && <CircularProgress size={24} />}
                    {saveAndSyncState.generateThumbnailStatus ===
                      Status.failed && (
                      <Icon
                        icon="tdesign:error-triangle-filled"
                        width="20"
                        color={"#f5d905"}
                      />
                    )}
                  </ListItemIcon>
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    <Icon icon="mdi:database-sync" width={30} />
                  </ListItemIcon>
                  <ListItemText primary="Syncing to Server" />
                  <ListItemIcon>
                    {saveAndSyncState.syncStatus === Status.completed && (
                      <Icon
                        icon="lets-icons:check-fill"
                        width={30}
                        color="green"
                      />
                    )}
                    {saveAndSyncState.syncStatus === Status.in_progress && (
                      <CircularProgress size={24} />
                    )}
                    {saveAndSyncState.syncStatus === Status.failed && (
                      <Icon
                        icon="tdesign:error-triangle-filled"
                        width="20"
                        color={"#f5d905"}
                      />
                    )}
                  </ListItemIcon>
                </ListItemButton>
              </ListItem>
            </List>

            <LinearProgress
              variant="determinate"
              value={
                (saveAndSyncState.savingStatus === Status.success ? 33 : 0) +
                (saveAndSyncState.generateThumbnailStatus === Status.success
                  ? 33
                  : 0) +
                (saveAndSyncState.syncStatus === Status.success ? 34 : 0)
              }
              className="mt-4"
            />

            <div className="flex flex-row justify-between items-center gap-4 mt-4">
              <Button
                variant="text"
                color="warning"
                onClick={() => {
                  route.back();
                }}
                size="small"
                startIcon={<Icon icon="ic:round-arrow-back-ios-new" />}
              >
                Back To Captive Portals
              </Button>
              <Button
                variant="text"
                color="primary"
                onClick={() =>
                  setSaveAndSyncState((prev) => ({ ...prev, dialog: false }))
                }
                size="small"
              >
                Close
              </Button>
            </div>
          </Paper>
        </div>
      </Modal>
    </>
  );
}

function PreviewPageChip({ page, selectedPage, setSelectedPage }) {
  let isSelected = selectedPage == page;
  return (
    <Chip
      onClick={() => setSelectedPage(page)}
      label={page == "portal" ? "Home" : page}
      color={isSelected ? "primary" : "default"}
      className={`!capitalize !p-1 !h-auto !cursor-pointer transition-all duration-300 z-10 transform hover:shadow-xl hover:scale-105 ${
        isSelected ? "shadow-xl scale-105" : ""
      }`}
    />
  );
}

export function VlanTable({ vlans }) {
  return (
    <TableContainer component={Paper}>
      <Table size="small" aria-label="a dense table">
        <TableHead>
          <TableRow>
            <TableCell>Vlan</TableCell>
            <TableCell align="right">Vlan Name</TableCell>
            <TableCell align="right">City</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {vlans &&
            vlans.length > 0 &&
            vlans.map((row) => (
              <TableRow
                key={row.vlan}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {row.vlan}
                </TableCell>
                <TableCell align="right">{row?.vlanName || ""}</TableCell>
                <TableCell align="right">{row?.city || ""}</TableCell>
              </TableRow>
            ))}
          {!vlans ||
            (vlans.length <= 0 && (
              <TableRow
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <p className="font-bold">Not Assigned to any Vlan</p>
                  <p className="font-thin text-sm flex flex-row items-center">
                    Visit Network <Icon icon="mdi:arrow-right" /> Vlan to assign
                  </p>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default function Page() {
  const searchParams = useSearchParams();
  const CPID = searchParams.get("id");
  if (!CPID) {
    return null;
  }

  const [pageState, setPageState] = useState({
    isLoading: false,
    captivePortal: null,
  });

  useEffect(() => {
    loadData();
  }, [CPID]);

  const loadData = async () => {
    setPageState((old) => ({
      ...old,
      isLoading: true,
    }));

    const resp = await findOne({ id: CPID });

    if (
      resp &&
      resp.data &&
      resp.data.list &&
      resp.data.list[0] &&
      resp.data.list[0].id == CPID
    ) {
      setPageState((old) => ({
        ...old,
        isLoading: false,
      }));
      formatToCaptivePortal(resp.data.list[0]);
    } else {
      ShowToast("error", "Failed to Load Captive Portal");
      setPageState((old) => ({
        ...old,
        isLoading: false,
        captivePortal: null,
      }));
    }
  };

  const formatToCaptivePortal = (data: CaptivePortal) => {
    function filterMediaByType(type) {
      let media = null;
      try {
        let temp = mediaList.filter((item) => item.type === type)[0].media;
        if (type == MediaType.slider) {
          temp = temp.map((m) => {
            return m.image;
          });
        } else {
          temp = temp[0].image;
        }
        media = temp;
      } catch (e) {
        console.log("filterMediaByType", e);
      }

      return media;
    }

    const config: CPSchemaType = data.config;
    const mediaList: CPMedia[] = data.media;
    config.logo = filterMediaByType(MediaType.logo);
    config.favicon = filterMediaByType(MediaType.favicon);
    config.bgImage = filterMediaByType(MediaType.bgImage);
    config.sliderImages = filterMediaByType(MediaType.slider);

    setPageState((old) => ({
      ...old,
      captivePortal: {
        ...data,
        config,
      },
    }));
  };

  return (
    <DefaultLayout>
      <div className="px-1">
        <Breadcrumb />
        {(pageState.isLoading || !pageState.captivePortal) && (
          <div className="flex flex-col">
            <div>
              <p> ID: {searchParams.get("id") || null} </p>
            </div>
            <div></div>
            <Skeleton
              variant="rounded"
              className="relative w-full min-h-[calc(60vh)]"
              animation="wave"
            />
          </div>
        )}
        {!pageState.isLoading && pageState.captivePortal && (
          <CPForm
            cp={{ ...pageState.captivePortal, config: null }}
            config={pageState.captivePortal.config}
          />
        )}
      </div>
    </DefaultLayout>
  );
}

// {
//   cpId: CPID,
//   logo: "",
//   bgType: "color",
//   bgColor: "",
//   bgImage: "",
//   favicon: "",
//   uae: { isBlocked: false },
//   accessCode: { isEnabled: false },
//   otp: {
//     otpLength: 5,
//     rateLimitationOTP: {
//       enabled: true,
//       cooldownSeconds: 60,
//     },
//   },
//   sliderImages: [],
//   slider: {
//     enabled: true,
//     height: "200px",
//     interval: 500,
//     touch: true,
//   },
//   txt: {
//     eng: {
//       title: "Muscat Airport",
//       secondaryTitle: "Login using SMS",
//       mobileNoFieldTitle: "Mobile No",
//       getOtpBtnTxt: "Get OTP",
//       otpnConfirmationBtnTxt: "Enter",
//       alertMsgUAEBlocked:
//         "For UAE subscribers, we kindly request you to collect your authentication code from the KIOSK. We apologize for the inconvenience, which is due to a sudden increase in charges from UAE operators.",
//       accessCodeBtnText: "Existing Security Code / Login via OTP",
//       otpAlertMessage: "Please check your mobile phone for OTP SMS.",
//       cooldownMessage:
//         "OTP has been requested. Please wait {seconds} seconds before trying again.",
//       errorEnterValidMobileNumer: "Enter Valid Mobile No.",
//       msgAfterOTPSent: "Please check your mobile phone for OTP SMS.",
//       errorMsgIfOTPFailedToSend: "OTP Failed to send try again.",
//       otpFieldPlaceHolder: "Enter OTP",
//       successPageTitle: "Login Successful",
//       failPageTitle: "Login Failed",
//       failePageDeaultErrorMsg: "Error Here",
//       failePageBtnTxt: "Retry",
//     },
//     ar: {
//       title: "Muscat Airport",
//       secondaryTitle: "Login using SMS",
//       mobileNoFieldTitle: "Mobile No",
//       getOtpBtnTxt: "Get OTP",
//       otpnConfirmationBtnTxt: "Enter",
//       alertMsgUAEBlocked:
//         "For UAE subscribers, we kindly request you to collect your authentication code from the KIOSK. We apologize for the inconvenience, which is due to a sudden increase in charges from UAE operators.",
//       accessCodeBtnText: "Existing Security Code / Login via OTP",
//       otpAlertMessage: "Please check your mobile phone for OTP SMS.",
//       cooldownMessage:
//         "OTP has been requested. Please wait {seconds} seconds before trying again.",
//       errorEnterValidMobileNumer: "Enter Valid Mobile No.",
//       msgAfterOTPSent: "Please check your mobile phone for OTP SMS.",
//       errorMsgIfOTPFailedToSend: "OTP Failed to send try again.",
//       otpFieldPlaceHolder: "Enter OTP",
//       successPageTitle: "Login Successful",
//       failPageTitle: "Login Failed",
//       failePageDeaultErrorMsg: "Error Here",
//       failePageBtnTxt: "Retry",
//     },
//   },
// },
