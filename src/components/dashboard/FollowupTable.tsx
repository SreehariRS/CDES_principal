"use client";

import { useState, useEffect } from "react";
import { ActionSidebar } from "@/components/micropages/ActionSidebar";
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { useFollowUpActions } from "@/hooks/action";
import { getUniqueKey } from "@/utils/reactKeys";
import type { FollowUpAction } from "@/types/followup";

type ActiveModal = "none" | "actionSidebar";

const getInitials = (name: string | null | undefined): string => {
  if (!name || name === "Nill") return "NA";
  const names = name.trim().split(" ");
  if (names.length >= 2) {
    return (names[0][0] + names[names.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

const getAvatarColor = (index: number): string => {
  const colors = [
    "bg-[#FFE5E8] text-[#E63946]",
    "bg-[#FFF7E6] text-[#EFB700]",
    "bg-[#E8F9EE] text-[#3CB371]",
    "bg-[#E8F0FF] text-[#183883]",
    "bg-[#F3E8FF] text-[#9D4EDD]",
  ];
  return colors[index % colors.length];
};

const displayValue = (value: any): string => {
  return value ?? "Nill";
};

import { useDashboardStore } from "@/store/useDashboardStore";

export function FollowupTable() {
  const { globalFilter } = useDashboardStore();
  const [activeModal, setActiveModal] = useState<ActiveModal>("none");
  const [selectedDateRange, setSelectedDateRange] = useState("today");
  const [selectedPerPage, setSelectedPerPage] = useState("20");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = parseInt(selectedPerPage, 10);

  useEffect(() => {
    if (globalFilter.period !== "custom") {
      const periodToFilter: Record<string, string> = {
        "today": "today",
        "yesterday": "yesterday",
        "this_week": "this_week",
        "this_month": "this_month",
      };
      const mappedFilter = periodToFilter[globalFilter.period] || "today";
      setSelectedDateRange(mappedFilter);
    } else {
    
      setSelectedDateRange("today"); 
    }
  }, [globalFilter]);

  const getDateRange = (filter: string): { startDate?: string; endDate?: string } => {
    const now = new Date();
    const formatDate = (date: Date) => date.toISOString().split('T')[0];
    
    switch (filter) {
      case 'today': {
        const today = formatDate(now);
        return { startDate: today, endDate: today };
      }
      case 'yesterday': {
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = formatDate(yesterday);
        return { startDate: yesterdayStr, endDate: yesterdayStr };
      }
      case 'this_week': {
        const startOfWeek = new Date(now);
        const day = startOfWeek.getDay();
        const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1); // Monday as start of week
        startOfWeek.setDate(diff);
        return { startDate: formatDate(startOfWeek), endDate: formatDate(now) };
      }
      case 'this_month': {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        return { startDate: formatDate(startOfMonth), endDate: formatDate(now) };
      }
      default:
        return {};
    }
  };

  const dateRange = getDateRange(selectedDateRange);

  const { data, isLoading, error } = useFollowUpActions({
    page: currentPage,
    limit: itemsPerPage,
    ...dateRange,
  });

  const followupActions = data?.data ?? [];
  const totalItems = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;
  const startItem = totalItems > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  const handlePerPageChange = (value: string) => {
    setSelectedPerPage(value);
    setCurrentPage(1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;
    
    if (totalPages === 0) {
      return [];
    }
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      if (currentPage > 3) {
        pages.push("...");
      }
      
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (currentPage < totalPages - 2) {
        pages.push("...");
      }
      
      pages.push(totalPages);
    }
    
    return pages;
  };

  const handleCreateNewAction = () => {
    setActiveModal("actionSidebar");
  };

  const handleCloseModal = () => {
    setActiveModal("none");
  };

  return (
    <section className="mx-auto w-full max-w-[2200px] px-4 py-6 sm:px-6 lg:px-10">
      <div className="rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.08)]">
        <div className="flex flex-col gap-3 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-heading text-xl font-bold text-[#2D2A32]">
              Customers Requiring Follow-Up
            </h3>
            <SimpleDropdown
              options={[
                { label: "Today", value: "today" },
                { label: "Yesterday", value: "yesterday" },
                { label: "This Week", value: "this_week" },
                { label: "This Month", value: "this_month" },
              ]}
              value={selectedDateRange}
              onChange={setSelectedDateRange}
            />
            {/* <button className="rounded-lg border border-[#9D4EDD] px-3 py-2 text-sm font-semibold text-[#9D4EDD]">
              Export
            </button> */}
          </div>
            {followupActions.length > 0 && (
              <button
                className="rounded-lg bg-[#183883] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                onClick={handleCreateNewAction}
              >
                Create New Action
              </button>
            )}
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E5E7EB] text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-[#6C6A73]">
              <tr>
                <th className="px-4 py-3 bg-[#F9F5FF] text-[#2D2A32]">Customer Name</th>
                <th className="px-4 py-3 bg-[#F9F5FF] text-[#2D2A32]">Vehicle Reg</th>
                <th className="px-4 py-3 bg-[#F9F5FF] text-[#2D2A32]">Supervisor</th>
                <th className="px-4 py-3 bg-[#F9F5FF] text-[#2D2A32]">Rating</th>
                <th className="px-4 py-3 bg-[#F9F5FF] text-[#2D2A32]">Issue Reported</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#6C6A73]">
                    Loading follow-up actions...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-red-600">
                    Error loading data. Please try again.
                  </td>
                </tr>
              ) : followupActions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#6C6A73]">
                    No follow-up actions found.
                  </td>
                </tr>
              ) : (
                followupActions.map((action, index) => {
                  const ownerName = displayValue(action.ticket?.ownerName);
                  const vehicleReg = displayValue(action.ticket?.vehicleReg);
                  const supervisorName = displayValue(action.ticket?.supervisor?.name);
                  const rating = action.questionRating ?? 0;
                  const comment = displayValue(action.comment);
                  const questionKeyword = action.questionKeyword;

                  return (
                    <tr key={getUniqueKey(action.id, index)}>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold ${getAvatarColor(index)}`}
                          >
                            {getInitials(ownerName)}
                          </span>
                          <span className="font-medium text-[#2D2A32]">{ownerName}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-mono text-sm text-[#6C6A73]">{vehicleReg}</td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#9D4EDD] to-[#7B2CBF]" />
                          <span className="text-sm text-[#2D2A32]">{supervisorName}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex text-base text-[#EFB700]">
                            {Array.from({ length: 5 }).map((_, starIndex) => (
                              <span key={starIndex} className={starIndex < Math.floor(rating) ? "opacity-100" : "opacity-30"}>
                                ★
                              </span>
                            ))}
                          </div>
                          <span className="font-semibold text-[#E63946]">
                            {rating > 0 ? rating.toFixed(1) : "Nill"}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 bg-[#F9F5FF]">
                        <div className="flex items-center gap-2 text-[#5B2C6F] font-medium">
                          <svg
                            className="h-4 w-4 text-[#7B2CBF]"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                          </svg>
                          {questionKeyword ? questionKeyword.replace(/_/g, " ") : "Nill"}
                        </div>
                        {comment && comment !== "Nill" && (
                          <div className="mt-1 text-xs text-[#9D4EDD] bg-[#F3E8FF] px-2 py-0.5 rounded-full inline-block">
                            {comment}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-col gap-3 border-t border-[#E5E7EB] pt-4 text-sm text-[#6C6A73] md:flex-row md:items-center md:justify-between">
          <p>
            Showing <span className="font-semibold text-[#2D2A32]">{startItem}-{endItem}</span> of{" "}
            <span className="font-semibold text-[#2D2A32]">{totalItems}</span> customers
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className={`rounded-lg border p-2 ${
                currentPage === 1
                  ? "border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed"
                  : "border-[#E5E7EB] text-[#2D2A32] hover:bg-[#F9FAFB]"
              }`}
            >
              ‹
            </button>
            {getPageNumbers().length > 0 && getPageNumbers().map((page, index) => {
              if (page === "...") {
                return (
                  <span key={`ellipsis-${index}`} className="px-2 text-[#9CA3AF]">
                    ...
                  </span>
                );
              }
              const pageNum = page as number;
              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageClick(pageNum)}
                  className={`rounded-lg border px-3 py-1 text-sm font-semibold ${
                    currentPage === pageNum
                      ? "border-[#9D4EDD] text-[#9D4EDD]"
                      : "border-[#E5E7EB] text-[#6C6A73] hover:bg-[#F9FAFB]"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`rounded-lg border p-2 ${
                currentPage === totalPages
                  ? "border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed"
                  : "border-[#E5E7EB] text-[#2D2A32] hover:bg-[#F9FAFB]"
              }`}
            >
              ›
            </button>
            <SimpleDropdown
              options={[
                { label: "5 per page", value: "5" },
                { label: "10 per page", value: "10" },
                { label: "25 per page", value: "25" },
                { label: "50 per page", value: "50" },
              ]}
              value={selectedPerPage}
              onChange={handlePerPageChange}
              align="left"
              width="w-40"
            />
          </div>
        </div>
      </div>
      {activeModal !== "none" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#05031A]/70" onClick={handleCloseModal} />
          <div className="relative z-10">
              {activeModal === "actionSidebar" && (
                <ActionSidebar
                  variant="modal"
                  onClose={handleCloseModal}
                  customers={followupActions.map((action) => ({
                    id: action.id,
                    feedbackId: action.feedbackId,
                    customer: displayValue(action.ticket?.ownerName),
                    rating: action.averageRating ?? 0,
                    issue: action.category ?? action.comment ?? "Issue details unavailable",
                    clientId: action.ticket?.clientId ?? action.clientId,
                    ticketId: action.ticketId,
                    questionKeyword: action.questionKeyword,
                    questionKey: action.questionKey,
                    questionRating: action.questionRating,
                  }))}
                />
              )}
          </div>
        </div>
      )}
    </section>
  );
}

