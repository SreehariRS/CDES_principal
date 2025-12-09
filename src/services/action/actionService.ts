import { apiClient } from "../apiClient";
import type {
  FollowUpActionsParams,
  FollowUpActionsResponse,
  ActionsParams,
  ActionsResponse,
  CreateActionPayload,
  ActionItem,
} from "@/types/followup";
import type { AssignmentStaff } from "@/types/staff";

export const getFollowUpActions = async (
  params: FollowUpActionsParams = {}
): Promise<FollowUpActionsResponse> => {
  const { page = 1, limit = 20, startDate, endDate } = params;

  const queryParams: any = { page, limit };
  if (startDate) {
    queryParams.startDate = startDate;
  }
  if (endDate) {
    queryParams.endDate = endDate;
  }

  const response = await apiClient.get<FollowUpActionsResponse>(
    "/follow-up/requiring-action",
    {
      params: queryParams,
    }
  );

  return response.data;
};

export const getActions = async (
  params: ActionsParams = {}
): Promise<ActionsResponse> => {
  const { page = 1, limit = 20 } = params;

  const response = await apiClient.get<ActionsResponse>(
    "/follow-up/actions",
    {
      params: { page, limit },
    }
  );

  return response.data;
};

export const createFollowUpAction = async (
  payload: CreateActionPayload
): Promise<ActionItem> => {
  const response = await apiClient.post<ActionItem>(
    "/follow-up/actions",
    payload
  );

  return response.data;
};

type StaffForAssignmentResponse = {
  staff: AssignmentStaff[];
};

export const getStaffForAssignment = async (): Promise<AssignmentStaff[]> => {
  const response = await apiClient.get<StaffForAssignmentResponse>(
    "/staff/for-assignment"
  );
  return response.data.staff ?? [];
};

export const updateActionStatus = async (
  id: string,
  payload: import("@/types/followup").UpdateActionStatusPayload
): Promise<import("@/types/followup").ActionStatusResponse> => {
  const response = await apiClient.patch<import("@/types/followup").ActionStatusResponse>(
    `/follow-up/actions/${id}/status`,
    payload
  );
  return response.data;
};

export const updateActionAssignment = async (
  id: string,
  toStaffId: string,
  reason?: string
): Promise<ActionItem> => {
  const response = await apiClient.patch<ActionItem>(
    `/follow-up/actions/${id}/reassign`,
    {
      toStaffId,
      ...(reason && { reason }),
    }
  );
  return response.data;
};