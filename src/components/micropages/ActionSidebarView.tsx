"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { useUpdateActionStatus, useUpdateActionAssignment, useStaffForAssignment } from "@/hooks/action";
import type { ActionItem } from "@/types/followup";
import type { ActionStatus } from "@/types/followup";

type ActionSidebarViewProps = {
  onClose?: () => void;
  variant?: "standalone" | "modal";
  action: ActionItem;
};

// Status mapping helpers
const mapApiStatusToDisplay = (status: string): string => {
  const statusMap: Record<string, string> = {
    pending: "Pending",
    in_progress: "In Progress",
    resolved: "Resolved",
    cancelled: "Cancelled",
  };
  return statusMap[status.toLowerCase()] || "Pending";
};

const mapDisplayStatusToApi = (status: string): ActionStatus => {
  const statusMap: Record<string, ActionStatus> = {
    "Pending": "pending",
    "In Progress": "in_progress",
    "Resolved": "resolved",
    "Cancelled": "cancelled",
  };
  return statusMap[status] || "pending";
};

const STATUS_OPTIONS = [
  { label: "Pending", value: "Pending" },
  { label: "In Progress", value: "In Progress" },
  { label: "Resolved", value: "Resolved" },
  { label: "Cancelled", value: "Cancelled"},
];

export function ActionSidebarView({
  onClose,
  variant = "standalone",
  action,
}: ActionSidebarViewProps) {
  const router = useRouter();
  const isModal = variant === "modal";
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  
  const [selectedStaffId, setSelectedStaffId] = useState(action.assignedStaff?.id || "");
  const [selectedStatus, setSelectedStatus] = useState(mapApiStatusToDisplay(action.status));
  const [resolution, setResolution] = useState(action.resolution || "");
  const [cancellationReason, setCancellationReason] = useState(action.cancellationReason || "");

  const { data: staffMembers = [], isLoading: isStaffLoading, isError: isStaffError } = useStaffForAssignment();
  const { mutateAsync: updateStatus, isPending: isUpdatingStatus } = useUpdateActionStatus();
  const { mutateAsync: updateAssignment, isPending: isUpdatingAssignment } = useUpdateActionAssignment();
  const isUpdating = isUpdatingStatus || isUpdatingAssignment;

  const hasStaffOptions = staffMembers.length > 0;
  const staffDropdownOptions = [
    {
      label: isStaffLoading ? "Loading staff..." : hasStaffOptions ? "Assign staff to resolve issue" : "No staff available",
      value: "",
    },
    ...staffMembers.map((member) => ({
      label: member.name || member.email || "Unnamed staff",
      value: member.id,
    })),
  ];

  // Reset fields when status changes
  useEffect(() => {
    if (selectedStatus !== "Resolved") {
      setResolution("");
    }
    if (selectedStatus !== "Cancelled") {
      setCancellationReason("");
    }
  }, [selectedStatus]);

  const handleSave = async () => {
    setFormError(null);

    // Validation
    if (selectedStatus === "Resolved" && !resolution.trim()) {
      setFormError("Resolution is required when marking as resolved.");
      return;
    }

    if (selectedStatus === "Cancelled" && !cancellationReason.trim()) {
      setFormError("Cancellation reason is required when marking as cancelled.");
      return;
    }

    const statusPayload: {
      status: ActionStatus;
      resolution?: string;
      cancellationReason?: string;
    } = {
      status: mapDisplayStatusToApi(selectedStatus),
    };

    if (selectedStatus === "Resolved") {
      statusPayload.resolution = resolution.trim();
    }

    if (selectedStatus === "Cancelled") {
      statusPayload.cancellationReason = cancellationReason.trim();
    }

    try {
      // Update status and assignment separately
      const promises: Promise<any>[] = [
        updateStatus({ id: action.id, payload: statusPayload }),
      ];

      // Only update assignment if it has changed
      if (selectedStaffId && selectedStaffId !== action.assignedTo) {
        promises.push(updateAssignment({ 
          id: action.id, 
          toStaffId: selectedStaffId,
          reason: `Reassigned to ${staffMembers.find(m => m.id === selectedStaffId)?.name || 'selected staff member'}`
        }));
      }

      await Promise.all(promises);
      
      setShowSuccessBanner(true);
      setTimeout(() => {
        setShowSuccessBanner(false);
        if (isModal && onClose) {
          setTimeout(onClose, 500);
        }
      }, 1000);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update action. Please try again.";
      setFormError(message);
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      router.back();
    }
  };

  const customerName = action.feedback?.ticket?.ownerName || "N/A";
  const rating = action.feedback?.averageRating?.toFixed(1) || "N/A";
  const issue = action.questionKeyword ? action.questionKeyword.replace(/_/g, " ") : "N/A";

  const successBanner = showSuccessBanner ? (
    <div className="fixed right-6 top-6 z-[10000] flex w-[360px] items-center gap-3 rounded-lg bg-[#3CB371] px-4 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="16" fill="white" />
          <path d="M9 16L14 21L23 12" stroke="#3CB371" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="font-body text-base font-semibold leading-[1.5] text-white">Action updated successfully</div>
    </div>
  ) : null;

  const content = (
    <div className="flex h-[650px] w-[428px] flex-col overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-[-4px_0px_24px_0px_rgba(90,24,154,0.15)]">
      <div className="relative flex shrink-0 items-start justify-between border-b border-[#E5E7EB] bg-gradient-to-br from-[rgba(123,44,191,1)] via-[rgba(123,44,191,1)] to-[rgba(90,24,154,1)] p-6">
        <div className="flex flex-col gap-2.5">
          <div className="text-[11px] leading-[1.4] text-white/80">ACTION DETAILS</div>
          <h1 className="font-body text-lg font-semibold leading-[1.4] text-white">{customerName}</h1>
        </div>
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-6 top-7 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white/20 hover:bg-white/30"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L11 11M11 1L1 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {successBanner}
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
        <div className="flex flex-col gap-2 px-6 pt-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">Customer Name</label>
          <div className="flex min-h-12 items-center rounded-lg border border-[#D1D5DB] bg-white px-3 cursor-default select-none">
            <span className="font-body text-base leading-[1.21] text-[#5913cb]">
              {customerName}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 px-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">Critical Rating*</label>
          <div className="flex min-h-12 items-center rounded-lg border border-[#5B2D91] bg-[#F8F6FF] px-3 cursor-default select-none">
            <span className="font-body text-base font-bold leading-[1.21] text-[#ff0000]">
              {rating}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 px-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">Issue Reported</label>
          <div className="flex min-h-12 items-center rounded-lg border border-[#D1D5DB] bg-white px-3 cursor-default select-none">
            <span className="font-body text-base leading-[1.21] text-[#5B2D91]">{issue}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 px-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">
            Responsible Staff*
          </label>
          <SimpleDropdown
            options={staffDropdownOptions}
            value={selectedStaffId}
            onChange={(value) => setSelectedStaffId(value)}
            align="left"
            width="w-full"
            buttonClassName="w-full justify-between"
            menuClassName="z-50"
          />
          {isStaffError && (
            <div className="font-body text-xs leading-[1.4] text-[#DC2626]">Unable to load staff list. Please try again.</div>
          )}
          {!isStaffLoading && !isStaffError && !hasStaffOptions && (
            <div className="font-body text-xs leading-[1.4] text-[#6C6A73]">
              No staff members are currently available for assignment.
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2 px-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">Status*</label>
          <SimpleDropdown
            options={STATUS_OPTIONS}
            value={selectedStatus}
            onChange={(value) => setSelectedStatus(value)}
            align="left"
            width="w-full"
            buttonClassName="w-full justify-between"
            menuClassName="z-50"
          />
        </div>

        {selectedStatus === "Resolved" && (
          <div className="mt-6 flex flex-col gap-2 px-6">
            <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">
              Resolution* <span className="text-xs font-normal text-[#6C6A73]">(Required for resolved status)</span>
            </label>
            <textarea
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              maxLength={500}
              placeholder="Describe the resolution..."
              className="min-h-[120px] rounded-lg border border-[#D1D5DB] bg-white p-3 font-body text-sm leading-[1.4] text-[#2D2A32] focus:border-[#9D4EDD] focus:outline-none placeholder:text-[#ADAEBC]"
            />
            <div className="text-right text-xs text-[#6C6A73]">{resolution.length}/500</div>
          </div>
        )}

        {selectedStatus === "Cancelled" && (
          <div className="mt-6 flex flex-col gap-2 px-6">
            <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">
              Cancellation Reason* <span className="text-xs font-normal text-[#6C6A73]">(Required for cancelled status)</span>
            </label>
            <textarea
              value={cancellationReason}
              onChange={(e) => setCancellationReason(e.target.value)}
              maxLength={500}
              placeholder="Explain why this action was cancelled..."
              className="min-h-[120px] rounded-lg border border-[#D1D5DB] bg-white p-3 font-body text-sm leading-[1.4] text-[#2D2A32] focus:border-[#9D4EDD] focus:outline-none placeholder:text-[#ADAEBC]"
            />
            <div className="text-right text-xs text-[#6C6A73]">{cancellationReason.length}/500</div>
          </div>
        )}

        {action.notes && (
          <div className="mt-6 flex flex-col gap-2 px-6">
            <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">Notes</label>
            <div className="flex min-h-[100px] flex-col rounded-lg border border-[#D1D5DB] bg-white p-3">
              <span className="font-body text-sm leading-[1.4] text-[#2D2A32]">{action.notes}</span>
            </div>
          </div>
        )}

        {formError && (
          <div className="mt-6 mx-6 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 font-body text-sm text-[#B91C1C]">
            {formError}
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3 border-t border-[rgba(157,78,221,0.2)] bg-white p-6">
        <button
          type="button"
          onClick={handleClose}
          disabled={isUpdating}
          className="flex h-12 w-[102px] items-center justify-center rounded-lg border border-[#9D4EDD] bg-transparent font-body text-base font-semibold leading-[1.21] text-[#5A189A] hover:bg-[rgba(90,24,154,0.05)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={isUpdating}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-linear-to-br from-[rgba(123,44,191,1)] via-[rgba(123,44,191,1)] to-[rgba(90,24,154,1)] px-4 py-3 font-body text-base font-semibold leading-[1.5] text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 14 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 4L7 20M3 10L7 14L11 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{isUpdating ? "Saving..." : "Save Action"}</span>
        </button>
      </div>
    </div>
  );

  if (isModal) {
    return content;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3E9FE] p-5">
      {content}
    </div>
  );
}