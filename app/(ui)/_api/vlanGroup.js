import request from "./request";
import { token, baseURL } from "./config";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";

export const vlanGroupQueryAll = async (reqData) => {
  let res = await request({
    url: "/api/vlanGroup/queryAll",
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

export const createVlanGroup = async (reqData) => {
  let res = await request({
    url: "/api/vlanGroup/create",
    method: "post",
    data: {
      ...reqData,
    },
  });

  if (res && res.data) {
    ShowToast("success", "Saved");
    return res.data;
  }
  return null;
};

export const updateVlanGroup = async (reqData) => {
  let res = await request({
    url: "/api/vlanGroup/update",
    method: "post",
    data: {
      ...reqData,
    },
  });

  if (res && res.data) {
    ShowToast("success", "Saved");
    return res.data;
  }
  return null;
};
// Find vlanGroup details with vlanGroup id
export const findById = async (reqData) => {
  let res = await request({
    url: "/api/vlanGroup/findOne",
    method: "post",
    data: {
      ...reqData,
    },
  });

  if (res && res.data) {
    return res.data;
  }
  return null;
};
