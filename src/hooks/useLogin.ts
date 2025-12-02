"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import { login } from "@/services/authService";
import { tokenStorage } from "@/services/tokenStorage";
import type { LoginPayload } from "@/types/auth";

export const useLogin = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
    onSuccess: (data) => {
      if (data.accessToken && data.refreshToken) {
        tokenStorage.setTokens({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        });
      }

      if (data.staff) {
        tokenStorage.setUser(data.staff);
      }

      router.replace("/");
    },
  });
};

