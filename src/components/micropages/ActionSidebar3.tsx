"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { CustomerDropdown, type CustomerOption } from "./CustomerDropdown";
import { followupRows, getIssueForCustomer } from "@/data/followupRows";

type ActionSidebar3Props = {
  onClose?: () => void;
  variant?: "standalone" | "modal";
  selectedCustomerName?: string | null;
  selectedCustomerRating?: number | null;
};

export function ActionSidebar3({
  onClose,
  variant = "standalone",
  selectedCustomerName,
  selectedCustomerRating,
}: ActionSidebar3Props) {
  const router = useRouter();
  const isModal = variant === "modal";
  const fallbackName = "Rajesh Sharma";
  const fallbackRating = 4;
  const customerOptions = useMemo(
    () =>
      followupRows.map(({ customer, rating }) => ({
        customer,
        rating,
      })),
    []
  );
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerOption>({
    customer: selectedCustomerName ?? fallbackName,
    rating: Number.isFinite(selectedCustomerRating)
      ? (selectedCustomerRating as number)
      : fallbackRating,
  });
  const currentIssue = useMemo(
    () => getIssueForCustomer(selectedCustomer?.customer) ?? "Issue details unavailable",
    [selectedCustomer?.customer]
  );
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const [showCopiedText, setShowCopiedText] = useState(false);
  // State to control visibility of actionable insights
  const [showActionableInsights, setShowActionableInsights] = useState(false);

  useEffect(() => {
    setSelectedCustomer({
      customer: selectedCustomerName ?? fallbackName,
      rating: Number.isFinite(selectedCustomerRating)
        ? (selectedCustomerRating as number)
        : fallbackRating,
    });
  }, [selectedCustomerName, selectedCustomerRating]);

  const handleCopy = () => {
    setShowCopiedText(true);
    setTimeout(() => {
      setShowCopiedText(false);
    }, 2000);
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      router.back();
    }
  };

  const handleSave = () => {
    setShowSuccessBanner(true);
    setTimeout(() => {
      setShowSuccessBanner(false);
    }, 3000);
  };

  // Handler for the "Get Insights" button
  const handleGetInsights = () => {
    setShowActionableInsights(true);
  };

  const containerClasses = [
    "flex h-[650px] w-[428px] flex-col overflow-hidden rounded-lg bg-white shadow-[0px_10px_40px_rgba(0,0,0,0.3)]",
  ].join(" ");

  const successBanner = showSuccessBanner ? (
    <div className="fixed right-6 top-6 z-[10000] flex w-[360px] items-center gap-3 rounded-lg bg-[#3CB371] px-4 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="16" fill="white" />
          <path d="M9 16L14 21L23 12" stroke="#3CB371" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="font-heading text-base font-semibold leading-[1.5] text-white">Action saved successfully</div>
    </div>
  ) : null;

  const sidebarContent = (
    <div className={containerClasses}>
      <div className="relative flex shrink-0 items-center justify-between border-b border-[#E5E7EB] bg-gradient-to-br from-[#7B2CBF] via-[#7B2CBF] to-[#5A189A] px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width="18" height="18" rx="2" fill="white" opacity="0.9" />
              <path d="M12 8V16M8 12H16" stroke="#7B2CBF" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-heading text-lg font-semibold leading-[1.3] text-white">Action Summary</h1>
            <p className="font-body text-[13px] leading-[1.2] text-white/80">Follow-up on low customer ratings</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleClose}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-white/20 transition-colors hover:bg-white/30"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L11 11M11 1L1 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {successBanner}
      </div>

      <div className="flex shrink-0 items-center gap-2 border-b border-[rgba(239,183,0,0.2)] bg-[rgba(239,183,0,0.1)] px-5 py-3">
        <div className="flex h-4 w-3 shrink-0 items-center justify-center">
          <svg width="12" height="16" viewBox="0 0 12 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 0L7.5 4.5L12 5L8.5 8.5L9.5 13.5L6 11L2.5 13.5L3.5 8.5L0 5L4.5 4.5L6 0Z" fill="#EFB700" />
          </svg>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-body text-sm font-medium leading-[1.4] text-[#2D2A32]">Action ID:</span>
          <span className="font-body text-sm font-bold leading-[1.4] text-[#5A189A]">#ACT-003</span>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col overflow-y-auto">
        <div className="mt-5 flex flex-col gap-2 px-5">
          <label className="font-body text-sm font-semibold leading-[1.2] text-[#2D2A32]">Customer Name*</label>
          <CustomerDropdown options={customerOptions} selectedOption={selectedCustomer} onSelect={setSelectedCustomer} />
        </div>

        <div className="mx-5 mt-4 flex items-start gap-3 rounded-lg border border-[#E0D9F5] bg-[#F8F6FF] p-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F4D0DA] p-1">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 1L9.5 6L14.5 7L10.5 10.5L11.5 15.5L8 13L4.5 15.5L5.5 10.5L1.5 7L6.5 6L8 1Z" fill="#E63946" />
            </svg>
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <div className="font-body text-xs font-medium uppercase leading-[1.2] text-[#6C6C77]">Issue Reported</div>
            <div className="font-body text-sm font-semibold leading-[1.2] text-[#2D2A32]">{currentIssue}</div>
            <div className="font-body text-xs leading-[1.2] text-[#6C6C77]">Customer rated this area low</div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 px-5">
          <label className="font-body text-sm font-semibold leading-[1.2] text-[#2D2A32]">Responsible Staff*</label>
          <div className="flex h-11 items-center justify-between rounded-lg border border-[#D1D5DB] bg-white px-3">
            <div className="flex items-center gap-2 flex-1">
              <span className="text-base leading-[1.5] text-[#6C6A73]">🧑‍💼</span>
              <span className="font-body text-sm leading-[1.2] text-[#6C6A73]">Assign staff to resolve issue</span>
            </div>
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 7.5L10 12.5L15 7.5" stroke="#6C6A73" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="mt-3 flex flex-col items-end gap-1.5 px-5">
          <label className="w-full font-body text-sm font-semibold leading-[1.2] text-[#2D2A32]">Comments / Notes</label>
          <div className="relative flex h-[120px] w-full flex-col rounded-lg border border-[#D1D5DB] bg-white">
            <div className="flex flex-1 items-start gap-2 p-3">
              <span className="flex h-5 w-4 shrink-0 items-start pt-0.5 text-base leading-[1.5] text-[#6C6A73]">✏️</span>
              <span className="flex-1 font-body text-sm leading-[1.2] text-[#ADAEBC]">Add remarks or Click Insights button</span>
            </div>
            <div className="absolute bottom-2.5 right-3 font-body text-xs leading-[1.3] text-[#6C6A73] text-right">0/300</div>
          </div>
          <button 
            className="mb-[-12px] flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#B0A6C2] bg-transparent px-2.5 py-1.5 font-body text-xs font-medium leading-[1.2] text-[#5B2D91] transition-colors hover:bg-[rgba(91,45,145,0.05)]"
            onClick={handleGetInsights}
          >
            <svg className="h-2.5 w-2.5 shrink-0" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 2V14M4 10L8 14L12 10" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Get Insights</span>
          </button>
        </div>

        {/* Conditionally render the Actionable Insights section */}
        {showActionableInsights && (
          <div className="relative mx-5 mt-4 flex flex-col gap-2.5 rounded-lg border border-[#5B2D91] bg-[#F8F6FF] p-4">
            <button
              type="button"
              onClick={handleCopy}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-md border-none bg-transparent transition-opacity hover:opacity-70"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 7H14C15.1046 7 16 7.89543 16 9V14C16 15.1046 15.1046 16 14 16H9C7.89543 16 7 15.1046 7 14V9C7 7.89543 7.89543 7 9 7Z" stroke="#B0A6C2" strokeWidth="1.5" />
                <path d="M11 10H14" stroke="#B0A6C2" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M11 13H13" stroke="#B0A6C2" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M14 7V6C14 4.89543 14.8954 4 16 4H19C20.1046 4 21 4.89543 21 6V12C21 13.1046 20.1046 14 19 14H17" stroke="#B0A6C2" strokeWidth="1.5" />
              </svg>
            </button>
            {showCopiedText && (
              <div className="absolute right-4 top-12 font-body text-xs font-medium text-[#7B2CBF]">Copied</div>
            )}
            <div className="flex items-start gap-3 pr-10">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#F4D0DA] p-1">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 1L9.5 6L14.5 7L10.5 10.5L11.5 15.5L8 13L4.5 15.5L5.5 10.5L1.5 7L6.5 6L8 1Z" fill="#E63946" />
                </svg>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <div className="font-body text-sm font-semibold leading-[1.2] text-[#2D2A32]">Actionable Insights</div>
                <div className="font-body text-xs font-medium leading-[1.2] text-[#6C6C77]">
                  Based on the reported issue, do not incur in future.
                </div>
              </div>
            </div>
            <div className="mt-2.5 flex flex-col gap-3 pl-1">
              <div className="flex items-start gap-2">
                <span className="shrink-0 -mt-0.5 font-body text-sm font-bold leading-[1.2] text-[#2D2A32]">•</span>
                <span className="font-body text-sm leading-[1.2] text-[#2D2A32]">
                  Connect with supervisor for immediate soft skills refresher training
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="shrink-0 -mt-0.5 font-body text-sm font-bold leading-[1.2] text-[#2D2A32]">•</span>
                <span className="font-body text-sm leading-[1.2] text-[#2D2A32]">
                  Review customer interaction protocols and greeting standards
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="shrink-0 -mt-0.5 font-body text-sm font-bold leading-[1.2] text-[#2D2A32]">•</span>
                <span className="font-body text-sm leading-[1.2] text-[#2D2A32]">
                  Schedule one-on-one coaching session on professional communication
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3 border-t border-[rgba(157,78,221,0.2)] bg-white px-5 py-4">
        <button
          type="button"
          onClick={handleClose}
          className="flex h-11 w-[90px] items-center justify-center rounded-lg border border-[#9D4EDD] bg-transparent font-body text-sm font-semibold leading-[1.2] text-[#5A189A] transition-colors hover:bg-[rgba(90,24,154,0.05)]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-gradient-to-br from-[#7B2CBF] via-[#7B2CBF] to-[#5A189A] px-4 py-3 font-body text-sm font-semibold leading-[1.4] text-white transition-opacity hover:opacity-90"
        >
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 6L8 11L3 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Save Action</span>
        </button>
      </div>
    </div>
  );

  if (isModal) {
    return sidebarContent;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3E9FE] p-5">
      {sidebarContent}
    </div>
  );
}