import request from "./request";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";

export const totalSessionForCardsByrangeAndVlan = async (reqData) => {
  let res = await request({
    url: "/api/reports/session/totalSessionForCardsByrangeAndVlan",
    method: "post",
    data: {
      ...reqData,
      data: null,
    },
  });

  if (res && res.data) {
    return res.data;
  }
  return null;
};

export const dataConsumptionByDay = async (reqData) => {
  let res = await request({
    url: "/api/reports/session/dataConsumptionByDay",
    method: "post",
    data: {
      ...reqData,
      data: null,
    },
  });

  if (res && res.data) {
    return res.data;
  }
  return null;
};
