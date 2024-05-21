import axios from "axios";  

const request = async ({ url, method, data = {}, token = null }) => {
  const axiosInstance = axios.create({
    headers: { 'Authorization': token }
  });

  try {
    let response = await axiosInstance.request({
      url: url,
      method,
      data
    });

    if (response && response.data) {
        return response.data;
    }
  } catch(e) {
    if (e && e.response && e.response.data && e.response.data.errorCode == "403") {
      alert("You are not authorized to access this screen.");
    }
  }
  return null
}

export default request;