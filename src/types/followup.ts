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
  averageRating: number;
  category: string;
  comment: string;
  submittedAt: string;
  ticketId: string;
  ticket: Ticket;
  clientId?: string;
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
}

