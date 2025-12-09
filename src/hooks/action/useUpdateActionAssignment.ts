"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateActionAssignment } from "@/services/action";
import type { ActionItem } from "@/types/followup";

type UpdateActionAssignmentParams = {
  id: string;
  toStaffId: string;
  reason?: string;
};

export const useUpdateActionAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation<ActionItem, Error, UpdateActionAssignmentParams>({
    mutationFn: ({ id, toStaffId, reason }) => updateActionAssignment(id, toStaffId, reason),
    onSuccess: () => {
      // Invalidate actions queries to refresh the list
      queryClient.invalidateQueries({ queryKey: ["actions"] });
    },
  });
};

