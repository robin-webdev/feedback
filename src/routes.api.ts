import axios, { AxiosInstance } from "axios";

let api: null | AxiosInstance = null;

try {
  let url = window?.feedbackAdmin?.root || "http://wordpress-feedback-plugin.local/wp-json/";
  api = axios.create({
    baseURL: url + "feedback-widget/v1/",
  });
} catch (error) {
  console.error(error);
}

export default api;
