"use client";
// @ts-nocheck
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import { Icon } from "@iconify/react";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CPSchema, CPSchemaType } from "@/app/core/models/schemas";
import { MediaSelector } from "./componenets/MediaSelector";
import { BGPicker } from "./componenets/BGPicker";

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
        images: [
          "",
          "",
          ""
        ],
        interval: 5000,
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
          title: "",
          secondaryTitle: "",
          mobileNoFieldTitle: "",
          alertMsgUAEBlocked: "",
          accessCodeBtnText: "",
          otpAlertMessage: "",
          cooldownMessage: "",
          errorEnterValidMobileNumer: "",
          msgAfterOTPSent: "",
          errorMsgIfOTPFailedToSend: "",
          successPageTitle: "",
          failPageTitle: "",
          failePageDeaultErrorMsg: "",
          failePageBtnTxt: ""
        }
      }
    }
  });

  const submitData = async (d) => {
    setIsSubmmitting(true);
    console.log(d);
    setIsSubmmitting(false);
  };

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
                {/* Captive Portal Configuration Form Goes here*/}
                <Accordion defaultExpanded>
                  <AccordionSummary
                    expandIcon={
                      <Icon
                        icon="ic:round-expand-more"
                        width="24"
                        height="24"
                      />
                    }
                    aria-controls="panel1-content"
                    id="panel1-header"
                  >
                    <Typography component="span">General Settings</Typography>
                  </AccordionSummary>
                  <AccordionDetails>


                    {/* 1. General Settings Upload Logo Upload Favicon Select
                    Background Type (Image | Color) Upload/choose background
                    image OR pick color */}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" >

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
                          name:"bgType",
                          label:"BG Type",
                          error: errors.bgType?.message
                        }}
                        BGColor={{
                          name:"bgColor",
                          label:"BG Color",
                          error: errors.bgColor?.message
                        }}
                        BGImage={{
                          name:"bgImage",
                          label:"BG Image",
                          error: errors.bgImage?.message
                        }}
                        control={control}
                      />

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
                    aria-controls="panel2-content"
                    id="panel2-header"
                  >
                    <Typography component="span">UAE Access</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    2. UAE Access Toggle: UAE Blocked Custom message (text
                    input)
                  </AccordionDetails>
                </Accordion>
                <Accordion >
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
                    3. Authentication Methods Toggle: Access Code Enabled OTP
                    Settings: OTP Length Enable Rate Limitation Cooldown Seconds
                  </AccordionDetails>
                  <AccordionActions>
                    <Button>Cancel</Button>
                    <Button>Agree</Button>
                  </AccordionActions>
                </Accordion>
                <Accordion >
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
                    <Typography component="span">Slider</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    4. Slider Toggle Slider Enabled Image Upload / Select
                    (multiple) Set Image Height Set Interval Touch Swipe Support
                  </AccordionDetails>
                  <AccordionActions>
                    <Button>Cancel</Button>
                    <Button>Agree</Button>
                  </AccordionActions>
                </Accordion>
                <Accordion >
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
                    5. Text Customization Tabs for English | Arabic Inputs for
                    each of the string options (can be grouped by section:
                    login, messages, OTP, etc.) Optional: rich-text editor (MUI
                    WYSIWYG) for formatting support
                  </AccordionDetails>
                  <AccordionActions>
                    <Button>Cancel</Button>
                    <Button>Agree</Button>
                  </AccordionActions>
                </Accordion>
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
