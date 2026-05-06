import axios from "axios";

export const baseURL = process.env.NEXT_PUBLIC_SARBON_API_URL;

const CLIENT_TOKEN = process.env.NEXT_PUBLIC_SARBON_CLIENT_TOKEN;

const FALLBACK_USER_TOKEN = process.env.NEXT_PUBLIC_SARBON_USER_TOKEN;

const request = axios.create({
  baseURL,
  timeout: 30000,
});

const errorHandler = (error) => {
  return Promise.reject(error?.response || error);
};

request.interceptors.request.use((config) => {
  if (typeof config.headers !== "object" || config.headers === null) {
    config.headers = {};
  }

  const userToken = FALLBACK_USER_TOKEN;

  const language =
    (typeof window !== "undefined" &&
      window.localStorage.getItem("app-language")) ||
    "uz";

  config.headers["X-Device-Type"] = "web";
  config.headers["X-Language"] = language;
  config.headers["X-Client-Token"] = CLIENT_TOKEN;
  config.headers["X-User-Token"] = userToken;
  config.headers["accept"] = "*/*";

  return config;
}, errorHandler);

request.interceptors.response.use((response) => response.data, errorHandler);

export default request;
