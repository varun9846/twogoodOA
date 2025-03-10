import axios from "axios";

const apiBaseUrl = "http://192.168.10.7:8081/authSrv"; // Auth Server API

export async function callAuth(reqData: any = {}) {
  try {
    let url = `${apiBaseUrl}/reports/otp-report`;
    const response = await axios.post(url, reqData, {
      headers: {
        "Content-Type": "application/json",
      }
    });

    if (response.status >= 200 && response.status < 300) {
      return response.data;
    }

    throw new Error("Auth Server API Error");
  } catch (e) {
    console.error("Auth API Call Error:", e);
    return null;
  }
}
