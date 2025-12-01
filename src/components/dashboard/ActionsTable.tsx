"use client";

import { useState, useEffect } from "react";
import { ActionSidebarView } from "@/components/micropages/ActionSidebarView";
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { useActions } from "@/hooks/action";
import { getUniqueKey } from "@/utils/reactKeys";
import type { ActionItem } from "@/types/followup";

type DisplayStatus = "Resolved" | "In Progress" | "Pending";

// Helper function to generate initials from name
const getInitials = (name: string | null | undefined): string => {
  if (!name || name === "Nill") return "NA";
  const names = name.trim().split(" ");
  if (names.length >= 2) {
    return (names[0][0] + names[names.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

// Helper function to get color for avatar based on index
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

// Helper function to handle null/undefined values
const displayValue = (value: any): string => {
  return value ?? "Nill";
};

// Helper function to map API status to display status
const mapStatus = (status: string | null | undefined): DisplayStatus => {
  if (!status) return "Pending";
  const statusLower = status.toLowerCase();
  if (statusLower === "resolved") return "Resolved";
  if (statusLower === "in_progress") return "In Progress";
  return "Pending";
};

// Helper function to format duration from minutes to HH:MM or display as-is
const formatDuration = (minutes: number | null | undefined): string => {
  if (minutes === null || minutes === undefined) return "—";
  if (minutes < 60) return minutes.toString();
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
};

const statusStyles: Record<DisplayStatus, string> = {
  Resolved: "bg-[#E8F9EE] text-[#3CB371]",
  "In Progress": "bg-[#FFF7E6] text-[#EFB700]",
  Pending: "bg-[#FFE5E8] text-[#E63946]",
};

export function ActionsTable() {
  const [isActionSidebarViewOpen, setIsActionSidebarViewOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<ActionItem | null>(null);
  const [selectedDateRange, setSelectedDateRange] = useState("today");
  const [selectedPerPage, setSelectedPerPage] = useState("20");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = parseInt(selectedPerPage, 10);

  // Fetch data from API
  const { data, isLoading, error } = useActions({
    page: currentPage,
    limit: itemsPerPage,
  });

  const actionItems = data?.data ?? [];
  const totalItems = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;
  const startItem = totalItems > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  // Reset to page 1 when items per page changes
  const handlePerPageChange = (value: string) => {
    setSelectedPerPage(value);
    setCurrentPage(1);
  };

  // Navigation handlers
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

  // Generate page numbers to display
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
      
      // Show last page
      pages.push(totalPages);
    }
    
    return pages;
  };

  const handleViewUpdate = (action: ActionItem) => {
    setSelectedAction(action);
    setIsActionSidebarViewOpen(true);
  };

  const handleCloseActionSidebarView = () => {
    setIsActionSidebarViewOpen(false);
    setSelectedAction(null);
  };

  return (
    <section className="mx-auto w-full max-w-[2200px] px-4 pb-6 sm:px-6 lg:px-10">
      <div className="rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-heading text-xl font-bold text-[#2D2A32]">
              Actions Taken on Low Ratings
            </h3>
            <SimpleDropdown
              options={[
                { label: "Today", value: "today" },
                { label: "Yesterday", value: "yesterday" },
                { label: "This Week", value: "week" },
                { label: "This Month", value: "month" },
              ]}
              value={selectedDateRange}
              onChange={setSelectedDateRange}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E5E7EB] text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-[#6C6A73]">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Critical Rating</th>
                <th className="px-4 py-3">Responsible Staff</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Time Taken (Mins)</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6C6A73]">
                    Loading actions...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-red-600">
                    Error loading data. Please try again.
                  </td>
                </tr>
              ) : actionItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#6C6A73]">
                    No actions found.
                  </td>
                </tr>
              ) : (
                actionItems.map((action, index) => {
                  const customerName = displayValue(action.feedback?.ticket?.ownerName);
                  const rating = action.feedback?.averageRating ?? 0;
                  const staffName = displayValue(action.assignedStaff?.name);
                  const status = mapStatus(action.status);
                  const duration = formatDuration(action.timeToResolve ?? action.timeToStart);

                  return (
                    <tr key={getUniqueKey(action.id, index)}>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold ${getAvatarColor(index)}`}
                          >
                            {getInitials(customerName)}
                          </span>
                          <span className="font-medium text-[#2D2A32]">{customerName}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-semibold text-[#f90404]">
                        {rating > 0 ? rating.toFixed(1) : "Nill"}
                      </td>
                      <td className="px-4 py-4 text-[#5b23b5]">{staffName}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="px-4 py-4">{duration}</td>
                      <td className="px-4 py-4 text-right">
                        <button
                          className="rounded-lg border border-[#9D4EDD] px-4 py-2 text-sm font-semibold text-[#9D4EDD]"
                          onClick={() => handleViewUpdate(action)}
                        >
                          View / Update
                        </button>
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
            <span className="font-semibold text-[#2D2A32]">{totalItems}</span> actions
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
      {isActionSidebarViewOpen && selectedAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#05031A]/70" onClick={handleCloseActionSidebarView} />
          <div className="relative z-10">
            <ActionSidebarView
              variant="modal"
              onClose={handleCloseActionSidebarView}
              selectedAction={{
                customer: displayValue(selectedAction.feedback?.ticket?.ownerName),
                rating: selectedAction.feedback?.averageRating ? selectedAction.feedback.averageRating.toFixed(1) : "Nill",
                issue: displayValue(selectedAction.feedback?.category),
                staff: displayValue(selectedAction.assignedStaff?.name),
                status: mapStatus(selectedAction.status),
                duration: formatDuration(selectedAction.timeToResolve ?? selectedAction.timeToStart),
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}

