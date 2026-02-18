import request from "./request";

export const vlanSessionQueryAll = async (reqData) => {
  const res = await request({
    url: "/api/vlanSession/queryAll",
    method: "post",
    data: {
      ...reqData,
      data: null
    }
  });

  if (res && res.data) {
    return res.data;
  }
  return null;
};

