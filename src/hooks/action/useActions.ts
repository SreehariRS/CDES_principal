"use client";

import { useQuery } from "@tanstack/react-query";

import { getActions } from "@/services/action";
import type { ActionsParams } from "@/types/followup";

export const useActions = (params: ActionsParams = {}) => {
  return useQuery({
    queryKey: ["actions", params],
    queryFn: () => getActions(params),
  });
};
