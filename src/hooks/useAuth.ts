"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import { logout } from "@/services/authService";
import { tokenStorage } from "@/services/tokenStorage";
import type { AuthTokens, Staff } from "@/types/auth";

export const useAuth = () => {
  const router = useRouter();
  const [tokens, setTokens] = useState<AuthTokens | null>(() => tokenStorage.getTokens());
  const [user, setUser] = useState<Staff | null>(() => tokenStorage.getUser());

  const { mutateAsync: logoutMutation, isPending: isLoggingOut } = useMutation({
    mutationFn: () => logout(),
    onSuccess: () => {
      setTokens(null);
      setUser(null);
      router.replace("/login");
    },
  });

  const syncTokens = useCallback(() => {
    setTokens(tokenStorage.getTokens());
    setUser(tokenStorage.getUser());
  }, []);

  useEffect(() => {
    syncTokens();

    if (typeof window === "undefined") {
      return;
    }

    const handleStorage = () => {
      syncTokens();
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, [syncTokens]);

  const isAuthenticated = useMemo(() => Boolean(tokens?.accessToken), [tokens]);

  const handleLogout = useCallback(async () => {
    await logoutMutation();
  }, [logoutMutation]);

  return {
    tokens,
    user,
    isAuthenticated,
    isLoggingOut,
    logout: handleLogout,
  };
};

