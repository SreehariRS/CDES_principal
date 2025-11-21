"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { CustomerDropdown, type CustomerOption } from "./CustomerDropdown";
import { followupRows, getIssueForCustomer } from "@/data/followupRows";

type ActionSidebar2Props = {
  onClose?: () => void;
  onSave?: () => void;
  variant?: "standalone" | "modal";
  selectedCustomerName?: string | null;
  selectedCustomerRating?: number | null;
};

export function ActionSidebar2({
  onClose,
  onSave,
  variant = "standalone",
  selectedCustomerName,
  selectedCustomerRating,
}: ActionSidebar2Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isModal = variant === "modal";
  const customerName = selectedCustomerName ?? searchParams.get("customer") ?? "Rajesh Sharma";
  const parsedRating = selectedCustomerRating ?? Number(searchParams.get("rating"));
  const customerRating = Number.isFinite(parsedRating) ? (parsedRating as number) : 4;
  const customerOptions = useMemo(
    () =>
      followupRows.map(({ customer, rating }) => ({
        customer,
        rating,
      })),
    []
  );
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerOption>({
    customer: customerName,
    rating: customerRating,
  });
  const currentIssue = useMemo(
    () => getIssueForCustomer(selectedCustomer?.customer) ?? "Issue details unavailable",
    [selectedCustomer?.customer]
  );

  useEffect(() => {
    setSelectedCustomer({ customer: customerName, rating: customerRating });
  }, [customerName, customerRating]);

  const handleSave = () => {
    if (onSave) {
      onSave();
    } else {
      router.push("/micropages/action-sidebar3");
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      router.back();
    }
  };

  const containerClasses = [
    "flex h-[650px] w-[428px] flex-col overflow-hidden rounded-lg bg-white shadow-[0px_10px_40px_rgba(0,0,0,0.3)]",
  ].join(" ");

  const sidebarContent = (
    <div className={containerClasses}>
      {/* Header Section */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#E5E7EB] bg-gradient-to-br from-[#7B2CBF] via-[#7B2CBF] to-[#5A189A] px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/20">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width="18" height="18" rx="2" fill="white" opacity="0.9" />
              <path d="M12 8V16M8 12H16" stroke="#7B2CBF" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-heading text-lg font-semibold leading-[1.3] text-white">Confirm Action</h1>
            <p className="font-body text-[13px] leading-[1.2] text-white/80">Review details before saving</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleClose}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-white/20 transition-colors hover:bg-white/30"
        >
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L11 11M11 1L1 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Action ID Section */}
      <div className="flex shrink-0 items-center border-b border-[rgba(239,183,0,0.2)] bg-[rgba(239,183,0,0.1)] px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-4 w-3.5 shrink-0 items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 0L8.5 4.5L13 5L9.5 8L10.5 13L7 10.5L3.5 13L4.5 8L1 5L5.5 4.5L7 0Z" fill="#F59E0B" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-body text-[13px] font-medium leading-[1.4] text-[#2D2A32]">Action ID:</span>
            <span className="font-body text-[13px] font-bold leading-[1.4] text-[#5A189A]">#ACT-003</span>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="relative flex flex-1 flex-col overflow-y-auto">
        <div className="mt-5 flex flex-col gap-2 px-5">
          <label className="font-body text-[13px] font-semibold leading-[1.2] text-[#2D2A32]">
            Customer Name<span className="ml-0.5 text-[#DC2626]">*</span>
          </label>
          <CustomerDropdown options={customerOptions} selectedOption={selectedCustomer} onSelect={setSelectedCustomer} />
        </div>

        {/* Issue Reported Section */}
        <div className="mx-5 mt-4 flex items-start gap-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-3">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="10" fill="#FEE2E2" />
              <path d="M10 6V10M10 14H10.01" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex flex-1 flex-col gap-0.5">
            <div className="font-body text-[10px] font-semibold uppercase leading-[1.4] tracking-[0.5px] text-[#DC2626]">
              ISSUE REPORTED
            </div>
            <div className="font-body text-sm font-semibold leading-[1.4] text-[#1F2937]">{currentIssue}</div>
            <div className="font-body text-xs leading-[1.4] text-[#6B7280]">Customer rated this area low</div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 px-5">
          <label className="font-body text-[13px] font-semibold leading-[1.2] text-[#2D2A32]">
            Responsible Staff<span className="ml-0.5 text-[#DC2626]">*</span>
          </label>
          <div className="flex h-11 items-center justify-between rounded-lg border border-[#D1D5DB] bg-white px-3">
            <div className="flex items-center gap-2 flex-1">
              <span className="text-base leading-[1.5] text-[#6C6A73]">👨‍💼</span>
              <span className="font-body text-sm leading-[1.2] text-[#6C6A73]">Assign staff to resolve issue</span>
            </div>
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 7.5L10 12.5L15 7.5" stroke="#6C6A73" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="mt-3 flex flex-col items-end gap-1.5 px-5">
          <label className="w-full font-body text-[13px] font-semibold leading-[1.2] text-[#2D2A32]">Comments / Notes</label>
          <div className="relative flex h-[120px] w-full flex-col rounded-lg border border-[#D1D5DB] bg-white">
            <div className="flex flex-1 items-start gap-2 p-2.5">
              <span className="flex h-5 w-4 shrink-0 items-start pt-0.5 text-base leading-[1.5] text-[#6C6A73]">✏️</span>
              <span className="flex-1 font-body text-sm leading-[1.2] text-[#ADAEBC]">Add remarks or Click Insights button</span>
            </div>
            <div className="absolute bottom-2.5 right-3 font-body text-[11px] leading-[1.3] text-[#6C6A73] text-right">0/300</div>
          </div>
          <button className="mb-[-12px] flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#B0A6C2] bg-transparent px-2.5 py-1.5 font-body text-xs font-medium leading-[1.2] text-[#5B2D91] transition-colors hover:bg-[rgba(91,45,145,0.05)]">
            <svg className="h-2.5 w-2.5 shrink-0" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 2L8 14M4 10L8 14L12 10" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Get Insights</span>
          </button>
        </div>
      </div>

      {/* Footer Section */}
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

