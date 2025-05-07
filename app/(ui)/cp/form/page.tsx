// @ts-nocheck
"use client";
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
  FormControl,
  FormControlLabel,
  FormLabel,
  InputAdornment,
  Paper,
  Radio,
  RadioGroup,
  TextField
} from "@mui/material";
import { SliderImagesManager } from "./componenets/SliderImagesManager";

export default function CPForm() {
  const [selectedVlanList, setSelectedVlanList] = useState([]);
  const [selectedPlanList, setSelectedPlanList] = useState([]);
  const [isSubmitting, setIsSubmmitting] = useState(false);
  const [selectVlanState, setSelectVlanState] = useState({
    options: [],
    isLoading: true
  });

  const [selectPlanState, setSelectPlanState] = useState({
    options: [],
    isLoading: true
  });

  const [mediaList, setMediaList] = useState({});

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors }
  } = useForm<CPSchemaType>({
    resolver: zodResolver(CPSchema),
    defaultValues: {
      logo: "",
      bgType: "color",
      bgColor: "",
      bgImage: "",
      favicon: "",
      uae: { isBlocked: false },
      accessCode: { isEnabled: false },
      otp: {
        otpLength: 5,
        rateLimitationOTP: {
          enabled: true,
          cooldownSeconds: 60
        }
      },
      slider: {
        enabled: true,
        height: "200px",
        images: [],
        interval: 500,
        touch: true
      },
      txt: {
        eng: {
          title: "Muscat Airport",
          secondaryTitle: "Login using SMS",
          mobileNoFieldTitle: "Mobile No",
          getOtpBtnTxt: "Get OTP",
          otpnConfirmationBtnTxt: "Enter",
          alertMsgUAEBlocked:
            "For UAE subscribers, we kindly request you to collect your authentication code from the KIOSK. We apologize for the inconvenience, which is due to a sudden increase in charges from UAE operators.",
          accessCodeBtnText: "Existing Security Code / Login via OTP",
          otpAlertMessage: "Please check your mobile phone for OTP SMS.",
          cooldownMessage:
            "OTP has been requested. Please wait {seconds} seconds before trying again.",
          errorEnterValidMobileNumer: "Enter Valid Mobile No.",
          msgAfterOTPSent: "Please check your mobile phone for OTP SMS.",
          errorMsgIfOTPFailedToSend: "OTP Failed to send try again.",
          otpFieldPlaceHolder: "Enter OTP",
          successPageTitle: "Login Successful",
          failPageTitle: "Login Failed",
          failePageDeaultErrorMsg: "Error Here",
          failePageBtnTxt: "Retry"
        },
        ar: {
          title: "Muscat Airport",
          secondaryTitle: "Login using SMS",
          mobileNoFieldTitle: "Mobile No",
          getOtpBtnTxt: "Get OTP",
          otpnConfirmationBtnTxt: "Enter",
          alertMsgUAEBlocked:
            "For UAE subscribers, we kindly request you to collect your authentication code from the KIOSK. We apologize for the inconvenience, which is due to a sudden increase in charges from UAE operators.",
          accessCodeBtnText: "Existing Security Code / Login via OTP",
          otpAlertMessage: "Please check your mobile phone for OTP SMS.",
          cooldownMessage:
            "OTP has been requested. Please wait {seconds} seconds before trying again.",
          errorEnterValidMobileNumer: "Enter Valid Mobile No.",
          msgAfterOTPSent: "Please check your mobile phone for OTP SMS.",
          errorMsgIfOTPFailedToSend: "OTP Failed to send try again.",
          otpFieldPlaceHolder: "Enter OTP",
          successPageTitle: "Login Successful",
          failPageTitle: "Login Failed",
          failePageDeaultErrorMsg: "Error Here",
          failePageBtnTxt: "Retry"
        }
      }
    }
  });

  // Watchers
  const isUAEBlocked = useWatch({ control, name: "uae.isBlocked" });
  const isAccessCodeEnabled = useWatch({
    control,
    name: "accessCode.isEnabled"
  });
  const authMethod = "otp";
  const isOTPRateLimitationOTPEnabled = useWatch({
    control,
    name: "otp.rateLimitationOTP.enabled"
  });
  const isSliderEnabled = useWatch({
    control,
    name: "slider.enabled"
  });
  const texts = useWatch({
    control,
    name: "txt"
  });

  const submitData = async (d) => {
    setIsSubmmitting(true);
    console.log(d);
    setIsSubmmitting(false);
  };

  useEffect(() => {
    let errors1 = errors;
    console.log("errors1", errors1);
  }, [errors]);

  return (
    <>
      <DefaultLayout>
        <div className="px-1">
          <Breadcrumb />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4">
            <div className="sm:col-span-2 bg-red-200">
              <form
                className="flex flex-1 flex-col justify-center"
                onSubmit={handleSubmit(submitData)}
              >
                <Accordion>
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
                            error: errors.bgType?.message
                          }}
                          BGColor={{
                            name: "bgColor",
                            label: "BG Color",
                            error: errors.bgColor?.message
                          }}
                          BGImage={{
                            name: "bgImage",
                            label: "BG Image",
                            error: errors.bgImage?.message
                          }}
                          control={control}
                        />
                      </div>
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
                      <Icon
                        icon="ic:round-expand-more"
                        width="24"
                        height="24"
                      />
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
                        <FormControl size="small">
                          <label
                            id="authMethod"
                            className="text-sm flex items-center gap-1"
                          >
                            Select Authentication Method
                          </label>
                          <RadioGroup
                            value={"otp"} // must be "true"/"false" for MUI
                          >
                            <FormControlLabel
                              value="otp"
                              control={<Radio size="small" />}
                              label="Mobile OTP"
                            />
                          </RadioGroup>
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
                            name="accessCode.isEnabled"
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
                          {errors.accessCode?.isEnabled && (
                            <Typography fontSize={12} style={{ color: "red" }}>
                              Required
                            </Typography>
                          )}
                        </FormControl>
                      </Paper>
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
                              valueAsNumber: true
                            })}
                            error={!!errors.otp?.otpLength}
                            helperText={errors.otp?.otpLength?.message}
                            inputProps={{
                              min: 3,
                              max: 10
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
                                    valueAsNumber: true
                                  }
                                )}
                                error={
                                  !!errors.otp?.rateLimitationOTP
                                    .cooldownSeconds
                                }
                                helperText={
                                  errors.otp?.rateLimitationOTP?.cooldownSeconds
                                    ?.message
                                }
                                InputProps={{
                                  endAdornment: (
                                    <InputAdornment position="end">
                                      Seconds
                                    </InputAdornment>
                                  ),
                                  inputProps: {
                                    min: 10
                                  }
                                }}
                              />
                            )}
                          </Paper>
                        </div>
                      </Paper>
                    </div>
                  </AccordionDetails>
                </Accordion>

                {isSliderEnabled && (
                  <Accordion defaultExpanded>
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
                                    max: 1000
                                  }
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
                                max: 1000
                              }
                            }}
                            error={!!errors.slider?.interval}
                            helperText={errors.slider?.interval?.message}
                            {...register("slider.interval", {
                              valueAsNumber: true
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
                              <Typography
                                fontSize={12}
                                style={{ color: "red" }}
                              >
                                Required
                              </Typography>
                            )}
                          </FormControl>
                        </Paper>
                        <SliderImagesManager
                          control={control}
                          name="slider.images"
                          label="Slider Images"
                          error={errors.slider?.images.message}
                        />
                      </div>
                    </AccordionDetails>
                  </Accordion>
                )}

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
                          <th className="px-4 py-2 w-1/2 text-right">
                            العربية
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {Object.entries(texts.eng).map(
                          ([key, engVal], index) => (
                            <tr
                              key={key}
                              className={
                                index % 2 === 0 ? "bg-white" : "bg-gray-50"
                              }
                            >
                              <td className="px-4 py-2 border-r border-gray-300">
                                {`txt.eng.${key}`}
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
                                {`txt.eng.${key}`}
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
                          )
                        )}
                      </tbody>
                    </table>
                  </AccordionDetails>
                </Accordion>

                <Button type="submit">Submit</Button>
              </form>
            </div>
            <div>
              {/* Captive Portal Preview*/}
              <h1> Preview Here </h1>
            </div>
          </div>
        </div>
      </DefaultLayout>
    </>
  );
}
