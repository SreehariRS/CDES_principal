"use client";

import { useMutation } from "@tanstack/react-query";

import { refreshSession } from "@/services/authService";

export const useRefreshToken = () => {
  return useMutation({
    mutationFn: () => refreshSession(),
  });
};

