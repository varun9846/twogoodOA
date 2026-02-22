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

export const sessionByDay = async (reqData, reportByEachVlan) => {
  let res = await request({
    url: `/api/reports/session/sessionByDay?reportByEachVlan=${reportByEachVlan}`,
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

export const getPeakHoursByVlanAndDateRange = async (reqData) => {
  let res = await request({
    url: "/api/reports/session/top10PeakHours",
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

export const getNewReturnByVlanAndDateRange = async (reqData) => {
  let res = await request({
    url: "/api/reports/session/newReturn",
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

export const peakHoursAnalysis = async (reqData) => {
  let res = await request({
    url: "/api/reports/session/peakHoursAnalysis",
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

export const OSAnalysis = async (reqData) => {
  let res = await request({
    url: "/api/reports/session/OSAnalysis",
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

export const browserAnalysis = async (reqData) => {
  let res = await request({
    url: "/api/reports/session/browserAnalysis",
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

export const deviceAnalysis = async (reqData) => {
  let res = await request({
    url: "/api/reports/session/deviceAnalysis",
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

export const loggedInUsers = async (reqData) => {
  let res = await request({
    url: "/api/reports/session/loggedInUsers",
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
