import axios from "axios";

import { apiClient } from "./apiClient";
import { tokenStorage } from "./tokenStorage";
import type { ApiEnvelope, AuthResponse, AuthTokens, LoginPayload } from "@/types/auth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not set.");
}

const resolvePayload = <T>(payload: ApiEnvelope<T> | T): T => {
  if (payload && typeof payload === "object" && "data" in payload) {
    return (payload as ApiEnvelope<T>).data;
  }

  return payload as T;
};

export const login = async (credentials: LoginPayload): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse | ApiEnvelope<AuthResponse>>(
    "/auth/login/principal",
    credentials,
  );

  return resolvePayload(response.data);
};

export const logout = async (): Promise<void> => {
  const refreshToken = tokenStorage.getRefreshToken();

  try {
    if (refreshToken) {
      await apiClient.post("/auth/logout", { refreshToken });
    } else {
      await apiClient.post("/auth/logout");
    }
  } finally {
    tokenStorage.clearTokens();
  }
};

export const refreshSession = async (): Promise<AuthTokens> => {
  const refreshToken = tokenStorage.getRefreshToken();

  if (!refreshToken) {
    throw new Error("Refresh token is not available");
  }

  const response = await axios.post<AuthTokens | ApiEnvelope<AuthTokens>>(
    `${API_BASE_URL}/auth/refresh`,
    { refreshToken },
  );

  const tokens = resolvePayload(response.data);
  const mergedTokens = {
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken ?? refreshToken,
  };
  tokenStorage.setTokens(mergedTokens);

  return mergedTokens;
};

export const getStoredTokens = (): AuthTokens | null => tokenStorage.getTokens();

