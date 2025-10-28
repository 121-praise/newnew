import axios, { AxiosError } from "axios";
import { getErrorMessage } from "@/utils/helpers";

const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

function subscribeTokenRefresh(cb: (token: string) => void) {
  refreshSubscribers.push(cb);
}

function onRefreshed(token: string) {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
}

function getToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("access_token");
  }
  return null;
}

export const failoverToLoginExcludedEndpoints: string[] = [
  "/auth/sign-in",
  "/auth/sign-up",
  "/auth/forgot-password",
  "/auth/reset-password",
];

http.interceptors.request.use(async (config) => {
  let token = getToken();
  const expiry = localStorage.getItem("token_expiry");

  if (token && expiry && Date.now() >= Number(expiry)) {
    if (!isRefreshing) {
      isRefreshing = true;
      token = await refreshToken();
      isRefreshing = false;
      if (token) onRefreshed(token);
    } else {
      token = await new Promise((resolve) => {
        subscribeTokenRefresh(resolve);
      });
    }
  }

  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }

  return config;
});

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const requestUrl = error?.config?.url;

    if (
      error.response?.status === 401 &&
      requestUrl &&
      !failoverToLoginExcludedEndpoints.includes(requestUrl)
    ) {
      localStorage.clear();
      if (typeof window !== "undefined") {
        const currentPath = window.location.pathname + window.location.search;
        localStorage.setItem("redirectAfterLogin", currentPath);
        window.location.href = "/";
        // return new Promise(() => {});
      }
    }
    return Promise.reject(error);
  }
);

async function refreshToken(): Promise<string | null> {
  try {
    const refresh_token = localStorage.getItem("refresh_token");
    if (!refresh_token) throw new Error("No refresh token available");

    const res = await http.post("/auth/refresh-token", {
      token: refresh_token,
    });

    const { accessToken, tokenExpiry } = res.data;

    if (!accessToken) throw new Error("Invalid refresh response");

    localStorage.setItem("access_token", accessToken);
    localStorage.setItem("token_expiry", tokenExpiry.toString());

    return accessToken;
  } catch (err) {
    const message = getErrorMessage(err);
    alert(message);
    localStorage.clear();
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
    return null;
  }
}

export default http;
