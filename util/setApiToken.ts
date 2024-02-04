import axios from "axios";

// import axios from 'axios';
const setAuthToken = (token: string) => {
  // console.log(message ? message : null, 'setAuthToken.js');
  // console.log(token, 'i am hit on initial level');
  if (token) {
    // Apply to every Reqest
    axios.defaults.headers.common["Authorization"] = token;

    // axios.defaults.headers.common['Access-Control-Allow-Origin'] = '*';
    // console.log(
    //   axios.defaults.headers.common.Authorization,
    //   "axios default common headers "
    // );
  } else {
    // Delete the Auth Header
    // axios.defaults.headers.common['Access-Control-Allow-Origin'] = '*';
    delete axios.defaults.headers.common["Authorization"];
  }
};
export default setAuthToken;
