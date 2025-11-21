"use client";

import { useRouter } from "next/navigation";

type CardViewProps = {
  onClose?: () => void;
  variant?: "standalone" | "modal";
};

const tableData = [
  { supervisor: "Anita George", rating: "5", ratingColor: "red", action: "Yes", status: "in-progress", staff: "Rahul Nair" },
  { supervisor: "Priya Thomas", rating: "4", ratingColor: "red", action: "No", status: "pending", staff: "Amit Sharma" },
  { supervisor: "Arun Pillai", rating: "5.9", ratingColor: "orange", action: "Yes", status: "in-progress", staff: "Kavita Nair" },
  { supervisor: "Deepu K", rating: "5", ratingColor: "red", action: "No", status: "pending", staff: ["Meera", "Chandran"] },
  { supervisor: "Vishnu Prasad", rating: "2", ratingColor: "red", action: "Yes", status: "in-progress", staff: "Lakshmi Iyer" },
  { supervisor: "Sanjay Kumar", rating: "6", ratingColor: "red", action: "No", status: "pending", staff: "Deepa Menon" },
  { supervisor: "Divya Menon", rating: "5.3", ratingColor: "red", action: "No", status: "pending", staff: "Rajiv Kumar" },
];

export function CardView({ onClose, variant = "standalone" }: CardViewProps) {
  const router = useRouter();
  const isModal = variant === "modal";

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      router.back();
    }
  };

  const containerClasses = [
    "flex h-[650px] w-[428px] flex-col overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#FAF9FF] shadow-[0px_0px_12px_0px_rgba(0,0,0,0.1)]",
  ].join(" ");

  const content = (
    <div className={containerClasses}>
        {/* Header */}
        <div className="relative flex items-center justify-between border-b border-[#E5E7EB] bg-gradient-to-r from-[rgba(0,45,114,1)] to-[rgba(91,45,145,1)] px-6 py-4 shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]">
          <h1 className="font-heading text-lg font-bold leading-[23px] text-white">Actions Requiring Follow up</h1>
          <button
            type="button"
            onClick={handleClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border-none bg-white/20 shadow-[0px_2px_6px_0px_rgba(0,0,0,0.2)] transition-colors hover:bg-white/30"
          >
            <svg width="12" height="24" viewBox="0 0 12 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 4L2 12L10 20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Table Wrapper */}
        <div className="mx-6 my-6 flex flex-1 flex-col overflow-hidden rounded-lg border border-[#E0D9F5]">
          {/* Table Header */}
          <div className="flex h-14 items-center rounded-t-[7px] bg-[#EDE9FF]">
            <div className="flex h-full w-[137.34px] items-center border-r border-transparent pl-4">
              <span className="font-body text-xs font-semibold leading-[14.52px] text-[#2E1E5B]">Supervisor</span>
            </div>
            <div className="flex h-full w-[107.78px] flex-col items-start justify-center border-r border-transparent pl-[46.66px]">
              <span className="font-body text-xs font-semibold leading-[14.52px] text-[#2E1E5B]">Overall</span>
              <span className="font-body text-xs font-semibold leading-[14.52px] text-[#2E1E5B]">Rating</span>
            </div>
            <div className="flex h-full w-[107.59px] items-center justify-center border-r border-transparent">
              <span className="font-body text-xs font-semibold leading-[14.52px] text-[#2E1E5B]">Action Taken</span>
            </div>
            <div className="flex h-full w-[109.45px] items-center justify-center border-r border-transparent">
              <span className="font-body text-xs font-semibold leading-[14.52px] text-[#2E1E5B]">Status</span>
            </div>
            <div className="flex h-full w-[137.83px] items-center pl-[18.83px]">
              <span className="font-body text-xs font-semibold leading-[14.52px] text-[#2E1E5B]">Responsible Staff</span>
            </div>
          </div>

          {/* Table Body */}
          <div className="flex flex-1 flex-col overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded [&::-webkit-scrollbar-track]:bg-[#F9FAFB] [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:bg-[#D1D5DB] [&::-webkit-scrollbar-thumb]:hover:bg-[#9CA3AF]">
            {tableData.map((row, index) => (
              <div key={index} className="flex h-10 items-center border-b border-[#E5E7EB] bg-[#F6F2FF] last:border-b-0">
                <div className="flex h-full w-[137.34px] shrink-0 items-center pl-4">
                  <span className="font-body text-sm font-medium leading-[16.94px] text-[#2D2A32]">{row.supervisor}</span>
                </div>
          <div className="flex h-full w-[107.78px] shrink-0 items-center justify-start pl-[30.66px]">
                  <span
                    className={[
                      "font-body text-sm font-bold leading-[16.94px]",
                      row.ratingColor === "red" ? "text-[#D93B3B]" : "text-[#E6A500]",
                    ].join(" ")}
                  >
                    {row.rating}
                  </span>
                </div>
                <div className="flex h-full w-[107.59px] shrink-0 items-center justify-center">
                  <span
                    className={[
                      "font-body text-sm font-bold leading-[16.94px]",
                      row.action === "Yes" ? "text-[#1E6F36]" : "text-[#D93B3B]",
                    ].join(" ")}
                  >
                    {row.action}
                  </span>
                </div>
                <div className="flex h-full w-[109.45px] shrink-0 items-center justify-center">
                  <span
                    className={[
                      "inline-flex h-6 items-center justify-center whitespace-nowrap rounded-[32px] px-3 py-2.5 font-body text-[11px] font-semibold leading-[13.31px]",
                      row.status === "in-progress"
                        ? "bg-[#FFF0B3] text-[#A68000]"
                        : "bg-[#FFD8D8] text-[#B30000]",
                    ].join(" ")}
                  >
                    {row.status === "in-progress" ? "In Progress" : "Pending"}
                  </span>
                </div>
                <div className="flex h-full w-[137.83px] shrink-0 items-center justify-start">
                  {Array.isArray(row.staff) ? (
                    <div className="flex flex-col gap-[3px] w-[65px]">
                      {row.staff.map((name, i) => (
                        <span key={i} className="font-body text-sm leading-[16.94px] text-[#6C6A73] w-full">
                          {name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="font-body text-sm leading-[16.94px] text-[#6C6A73]">{row.staff}</span>
                  )}
                </div>
              </div>
            ))}
        </div>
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

