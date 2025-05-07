"use client";
// @ts-nocheck
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import CardMenue from "@/app/core/components/CardMenu";
import { Icon } from "@iconify/react";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { useState } from "react";
import { Control, Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CPSchema, CPSchemaType, MediaType } from "@/app/core/models/schemas";
import { Drawer, Paper } from "@mui/material";
import { set } from "lodash";
import { ImageCard, Media } from "../media/page";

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
      bg: "",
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
