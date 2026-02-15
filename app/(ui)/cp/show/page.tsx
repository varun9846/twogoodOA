// @ts-nocheck
"use client";
import * as React from "react";
import DefaultLayout from "@/app/core/components/Layouts/DefaultLayout";
import Breadcrumb from "@/app/core/components/Breadcrumbs/Breadcrumb";
import { useEffect, useState } from "react";
import { CPSchemaType } from "@/app/core/models/schemas";
import {
  Skeleton
} from "@mui/material";
import {
  findOne
} from "../../_api/captivePortal";

import ShowToast from "@/app/core/components/ToastProvider/ShowToast";

import { useSearchParams } from "next/navigation";
import { CaptivePortal, CPMedia, MediaType } from "@prisma/client";
import CPForm from "./componenets/CPForm";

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
      formatToCaptivePortal(resp?.data?.list[0]);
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
        let temp = mediaList?.filter((item) => item?.type === type)?.[0]?.media;
        if (type == MediaType.slider) {
          temp = temp.map((m) => {
            return m.image;
          });
        } else {
          temp = temp[0].image;
        }
        media = temp;
      } catch (e) {
        console.log("filterMediaByType Error", e);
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
