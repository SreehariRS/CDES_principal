"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateActionStatus } from "@/services/action";
import type { UpdateActionStatusPayload, ActionStatusResponse } from "@/types/followup";

type UpdateActionStatusParams = {
  id: string;
  payload: UpdateActionStatusPayload;
};

export const useUpdateActionStatus = () => {
  const queryClient = useQueryClient();

  return useMutation<ActionStatusResponse, Error, UpdateActionStatusParams>({
    mutationFn: ({ id, payload }) => updateActionStatus(id, payload),
    onSuccess: () => {
      // Invalidate actions queries to refresh the list
      queryClient.invalidateQueries({ queryKey: ["actions"] });
    },
  });
};
