export interface Supervisor {
  id: string;
  name: string;
}

export interface Ticket {
  id: string;
  ownerName: string;
  vehicleReg: string;
  supervisorId: string;
  supervisor: Supervisor;
  clientId?: string;
}

export interface FollowUpAction {
  id: string;
  feedbackId: string;
  averageRating: number;
  category: string;
  comment: string;
  submittedAt: string;
  ticketId: string;
  ticket: Ticket;
  clientId?: string;
  questionKeyword?: string;
  questionKey?: string;
  questionRating?: number;
}

export interface FollowUpActionsResponse {
  data: FollowUpAction[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FollowUpActionsParams {
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
}

// Actions List Types
export interface ActionCreator {
  id: string;
  name: string;
  email: string;
}

export interface AssignedStaff {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface ActionTicket {
  ownerName: string;
  vehicleReg: string;
}

export interface ActionFeedback {
  id: string;
  averageRating: number;
  category: string;
  comment: string;
  ticket: ActionTicket;
}

export interface ActionItem {
  id: string;
  feedbackId: string;
  clientId: string;
  createdBy: string;
  assignedTo: string;
  questionKey: string;
  questionRating: number;
  questionKeyword: string;
  priority: string;
  status: string;
  notes: string;
  resolution: string | null;
  cancellationReason: string | null;
  createdAt: string;
  assignedAt: string;
  startedAt: string | null;
  resolvedAt: string | null;
  cancelledAt: string | null;
  updatedAt: string;
  timeToStart: number | null;
  timeToResolve: number | null;
  feedback: ActionFeedback;
  creator: ActionCreator;
  assignedStaff: AssignedStaff;
}

export interface ActionsResponse {
  data: ActionItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ActionsParams {
  page?: number;
  limit?: number;
}

export interface CreateActionPayload {
  feedbackId: string;
  assignedTo: string;
  notes?: string;
  clientId?: string;
  priority?: "low" | "medium" | "high";
  questionKey: string;
}

export type ActionStatus = "pending" | "in_progress" | "resolved" | "cancelled";

export interface UpdateActionStatusPayload {
  status: ActionStatus;
  resolution?: string;
  cancellationReason?: string;
}

export interface ActionStatusResponse {
  id: string;
  status: string;
  startedAt: string | null;
  resolvedAt: string | null;
  cancelledAt: string | null;
  timeToStart: number | null;
  timeToResolve: number | null;
  resolution: string | null;
  cancellationReason: string | null;
}
