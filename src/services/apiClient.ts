import axios, {
  AxiosError,
  AxiosHeaders,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

import { tokenStorage } from "./tokenStorage";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not set.");
}

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const refreshClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const unwrapData = <T>(response: AxiosResponse<T>): T => {
  const payload = response.data as { data?: T };
  if (payload && typeof payload === "object" && "data" in payload && payload.data) {
    return payload.data;
  }

  return response.data;
};

const ensureAxiosHeaders = (headers: InternalAxiosRequestConfig["headers"]) => {
  if (headers instanceof AxiosHeaders) {
    return headers;
  }

  return AxiosHeaders.from(headers ?? {});
};

const updateAuthHeader = (config: InternalAxiosRequestConfig, token: string) => {
  const headers = ensureAxiosHeaders(config.headers);
  headers.set("Authorization", `Bearer ${token}`);
  config.headers = headers;
};

let refreshPromise: Promise<string | null> | null = null;

const refreshAccessToken = async (): Promise<string | null> => {
  const refreshToken = tokenStorage.getRefreshToken();

  if (!refreshToken) {
    return null;
  }

  const response = await refreshClient.post("/auth/refresh", { refreshToken });
  const tokens = unwrapData(response) as { accessToken?: string; refreshToken?: string };

  if (!tokens?.accessToken) {
    throw new AxiosError("Refresh token response did not include an access token");
  }

  tokenStorage.setTokens({
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken ?? refreshToken,
  });

  return tokens.accessToken;
};

apiClient.interceptors.request.use((config) => {
  const token = tokenStorage.getAccessToken();

  if (token) {
    updateAuthHeader(config, token);
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const status = error.response?.status;
    const originalConfig = error.config as RetryableRequestConfig | undefined;

    if ((status === 401 || status === 403) && originalConfig && !originalConfig._retry) {
      originalConfig._retry = true;

      if (!refreshPromise) {
        refreshPromise = refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
      }

      try {
        const newAccessToken = await refreshPromise;

        if (!newAccessToken) {
          tokenStorage.clearTokens();
          return Promise.reject(error);
        }

        updateAuthHeader(originalConfig, newAccessToken);
        return apiClient(originalConfig);
      } catch (refreshError) {
        tokenStorage.clearTokens();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export { apiClient, unwrapData };

