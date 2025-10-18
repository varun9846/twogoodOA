import request from "./request";
import { token, baseURL } from "./config";
import ShowToast from "@/app/core/components/ToastProvider/ShowToast";

export const vlansQueryAll = async (reqData) => {
  let res = await request({
    url: "/api/vlan/queryAll",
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

export const createVlan = async (reqData) => {
  let res = await request({
    url: "/api/vlan/create",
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

export const updateVlan = async (reqData) => {
  let res = await request({
    url: "/api/vlan/update",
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
// Find vlan details with vlan id
export const findByVlan = async (reqData) => {
  let res = await request({
    url: "/api/vlan/findVlan",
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
