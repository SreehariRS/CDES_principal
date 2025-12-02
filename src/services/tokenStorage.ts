import type { AuthTokens, Staff } from "@/types/auth";

const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";
const USER_KEY = "user";

const isBrowser = () => typeof window !== "undefined";

const getItem = (key: string) => {
  if (!isBrowser()) {
    return null;
  }

  return window.localStorage.getItem(key);
};

const setItem = (key: string, value: string) => {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(key, value);
};

const removeItem = (key: string) => {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.removeItem(key);
};

export const tokenStorage = {
  getAccessToken: () => getItem(ACCESS_TOKEN_KEY),
  getRefreshToken: () => getItem(REFRESH_TOKEN_KEY),
  getTokens: (): AuthTokens | null => {
    const accessToken = tokenStorage.getAccessToken();
    const refreshToken = tokenStorage.getRefreshToken();

    if (!accessToken || !refreshToken) {
      return null;
    }

    return { accessToken, refreshToken };
  },
  setTokens: ({ accessToken, refreshToken }: AuthTokens) => {
    setItem(ACCESS_TOKEN_KEY, accessToken);
    setItem(REFRESH_TOKEN_KEY, refreshToken);
  },
  getUser: (): Staff | null => {
    const userStr = getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },
  setUser: (user: Staff) => {
    setItem(USER_KEY, JSON.stringify(user));
  },
  clearTokens: () => {
    removeItem(ACCESS_TOKEN_KEY);
    removeItem(REFRESH_TOKEN_KEY);
    removeItem(USER_KEY);
  },
};

