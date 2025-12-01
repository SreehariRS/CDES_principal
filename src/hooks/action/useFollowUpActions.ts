"use client";

import { useQuery } from "@tanstack/react-query";

import { getFollowUpActions } from "@/services/action";
import type { FollowUpActionsParams } from "@/types/followup";

export const useFollowUpActions = (params: FollowUpActionsParams = {}) => {
  return useQuery({
    queryKey: ["followUpActions", params],
    queryFn: () => getFollowUpActions(params),
  });
};
