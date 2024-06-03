import ShowToast from "@/app/core/components/ToastProvider/ShowToast";
import axios from "axios";  
import Error from "next/error";

const request = async ({ url, method, data = {}, token = null, noAlerts }) => {
  const axiosInstance = axios.create({
    headers: { 'Authorization': token }
  });

  try {

    let response = await axiosInstance.request({
      url: url,
      method,
      data
    });

    if (!(response.status >= 200 && response.status <= 299)) {
      throw new Error("Server Error");
    }

    if (response && response.data) {
        return response.data;
    }

  } catch(e) {
    if (!noAlerts) {
      console.log({error: e});
      if (e && e.response && e.response.data && e.response.data.errorCode == "403") {
        ShowToast("error", "You are not authorized to access this screen.");
      } else if (e) {
        ShowToast("error", "Sorry, something went wrong. We're fixing it. Please try again later.");
      }
    }
  }
  return null
}

export default request;