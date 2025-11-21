"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type ActionDetails = {
  customer: string;
  rating: string;
  issue: string;
  staff: string;
  status: "Resolved" | "In Progress" | "Pending";
  duration: string;
};

type ActionSidebarViewProps = {
  onClose?: () => void;
  variant?: "standalone" | "modal";
  selectedCustomerName?: string | null;
  selectedAction?: ActionDetails | null;
};

export function ActionSidebarView({
  onClose,
  variant = "standalone",
  selectedCustomerName,
  selectedAction,
}: ActionSidebarViewProps) {
  const router = useRouter();
  const isModal = variant === "modal";
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const fallbackAction: ActionDetails = useMemo(
    () => ({
      customer: "Rajesh Sharma",
      rating: "4.0",
      issue: "Bill Explanation",
      staff: "Aneesh Kannur",
      status: "Pending",
      duration: "02:30",
    }),
    []
  );
  const actionDetails = selectedAction ?? fallbackAction;
  const customerDisplay = selectedCustomerName ?? actionDetails.customer;

  const handleSave = () => {
    setShowSuccessBanner(true);
    setTimeout(() => setShowSuccessBanner(false), 3000);
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      router.back();
    }
  };

  const successBanner = showSuccessBanner ? (
    <div className="fixed right-6 top-6 z-[10000] flex w-[360px] items-center gap-3 rounded-lg bg-[#3CB371] px-4 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="16" fill="white" />
          <path d="M9 16L14 21L23 12" stroke="#3CB371" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="font-body text-base font-semibold leading-[1.5] text-white">Action saved successfully</div>
    </div>
  ) : null;

  const content = (
    <div className="flex h-[650px] w-[428px] flex-col overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-[-4px_0px_24px_0px_rgba(90,24,154,0.15)]">
      <div className="relative flex shrink-0 items-start justify-between border-b border-[#E5E7EB] bg-gradient-to-br from-[rgba(123,44,191,1)] via-[rgba(123,44,191,1)] to-[rgba(90,24,154,1)] p-6">
        <div className="flex flex-col gap-2.5">
          <div className="text-[11px] leading-[1.4] text-white/80">ACTION DETAILS</div>
          <h1 className="font-body text-lg font-semibold leading-[1.4] text-white">{customerDisplay}</h1>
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
          {/* Made completely non-editable with no focus, cursor, or interaction */}
          <div className="flex min-h-12 items-center rounded-lg border border-[#D1D5DB] bg-white px-3 cursor-default select-none">
            <span className="font-body text-base leading-[1.21] text-[#5913cb]">
              {customerDisplay}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 px-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">Critical Rating*</label>
          {/* Made completely non-editable with no focus, cursor, or interaction */}
          <div className="flex min-h-12 items-center rounded-lg border border-[#5B2D91] bg-[#F8F6FF] px-3 cursor-default select-none">
            <span className="font-body text-base font-bold leading-[1.21] text-[#ff0000]">
              {actionDetails.rating}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 px-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">Issue Reported</label>
          {/* Made completely non-editable with no focus, cursor, or interaction */}
          <div className="flex min-h-12 items-center rounded-lg border border-[#D1D5DB] bg-white px-3 cursor-default select-none">
            <span className="font-body text-base leading-[1.21] text-[#5B2D91]">{actionDetails.issue}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 px-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">Supervisor</label>
          <div className="flex h-12 items-center justify-between rounded-lg border border-[#D1D5DB] bg-white px-3">
            <span className="font-body text-base leading-[1.21] text-[#2D2A32]">{actionDetails.staff}</span>
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 7.5L10 12.5L15 7.5" stroke="#6C6A73" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 px-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">Status</label>
          <div className="flex h-12 items-center justify-between rounded-lg border border-[#D1D5DB] bg-white px-3">
            <span className="font-body text-base leading-[1.21] text-[#2D2A32]">{actionDetails.status}</span>
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 7.5L10 12.5L15 7.5" stroke="#6C6A73" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 px-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">Comments / Notes</label>
          <div className="flex min-h-[146px] flex-col rounded-lg border border-[#D1D5DB] bg-white p-3.5">
            <div className="flex flex-col gap-3 pl-1">
              <div className="flex items-start gap-2">
                <span className="shrink-0 -mt-0.5 font-body text-sm font-bold leading-[1.21] text-[#2D2A32]">•</span>
                <span className="font-body text-sm leading-[1.21] text-[#2D2A32]">
                  Connect with supervisor for immediate soft skills refresher training
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="shrink-0 -mt-0.5 font-body text-sm font-bold leading-[1.21] text-[#2D2A32]">•</span>
                <span className="font-body text-sm leading-[1.21] text-[#2D2A32]">
                  Review customer interaction protocols and greeting standards
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="shrink-0 -mt-0.5 font-body text-sm font-bold leading-[1.21] text-[#2D2A32]">•</span>
                <span className="font-body text-sm leading-[1.21] text-[#2D2A32]">
                  Schedule one-on-one coaching session on professional communication
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 px-6">
          <label className="font-body text-sm font-semibold leading-[1.21] text-[#2D2A32]">
            Time Taken since the problem reported
          </label>
          <div className="flex min-h-12 items-center rounded-lg border border-[#D1D5DB] bg-white px-3">
            <span className="font-body text-base leading-[1.21] text-[#5A189A]">{actionDetails.duration}</span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 border-t border-[rgba(157,78,221,0.2)] bg-white p-6">
        <button
          type="button"
          onClick={handleClose}
          className="flex h-12 w-[102px] items-center justify-center rounded-lg border border-[#9D4EDD] bg-transparent font-body text-base font-semibold leading-[1.21] text-[#5A189A] hover:bg-[rgba(90,24,154,0.05)]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-gradient-to-br from-[rgba(123,44,191,1)] via-[rgba(123,44,191,1)] to-[rgba(90,24,154,1)] px-4 py-3 font-body text-base font-semibold leading-[1.5] text-white hover:opacity-90"
        >
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 14 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 4L7 20M3 10L7 14L11 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Save Action</span>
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

