"use client";

import { useState, useEffect } from "react";
import { ActionSidebarView } from "@/components/micropages/ActionSidebarView";
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";

type ActionRow = {
  initials: string;
  color: string;
  customer: string;
  rating: string;
  staff: string;
  status: "Resolved" | "In Progress" | "Pending";
  duration: string;
  issue: string;
};

const actions: ActionRow[] = [
  {
    initials: "RS",
    color: "bg-[#FFE5E8] text-[#E63946]",
    customer: "Rajesh Sharma",
    rating: "4.0",
    staff: "Aneesh Kannur",
    status: "Resolved",
    duration: "02:30",
    issue: "Bill Explanation",
  },
  {
    initials: "AP",
    color: "bg-[#FFF7E6] text-[#EFB700]",
    customer: "Anita Patel",
    rating: "5.5",
    staff: "Rajesh Kamath",
    status: "In Progress",
    duration: "45",
    issue: "Complaint Resolution",
  },
  {
    initials: "DM",
    color: "bg-[#FFE5E8] text-[#E63946]",
    customer: "Divya Menon",
    rating: "6.0",
    staff: "Arun Pillai",
    status: "Pending",
    duration: "—",
    issue: "Supervisor Courtesy",
  },
  {
    initials: "KM",
    color: "bg-[#FFEEDD] text-[#F97316]",
    customer: "Kavitha Murthy",
    rating: "5.8",
    staff: "Vinesh P",
    status: "In Progress",
    duration: "01:15",
    issue: "Clean & Finish",
  },
  {
    initials: "AS",
    color: "bg-[#FFE5E8] text-[#E63946]",
    customer: "Arjun Shenoy",
    rating: "4.5",
    staff: "Pradeep Kumar",
    status: "Resolved",
    duration: "03:20",
    issue: "You Recommend Us?",
  },
  
];

const statusStyles: Record<ActionRow["status"], string> = {
  Resolved: "bg-[#E8F9EE] text-[#3CB371]",
  "In Progress": "bg-[#FFF7E6] text-[#EFB700]",
  Pending: "bg-[#FFE5E8] text-[#E63946]",
};

export function ActionsTable() {
  const [isActionSidebarViewOpen, setIsActionSidebarViewOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<ActionRow | null>(null);
  const [selectedDateRange, setSelectedDateRange] = useState("today");
  const [selectedPerPage, setSelectedPerPage] = useState("5");
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate pagination values
  const itemsPerPage = parseInt(selectedPerPage, 10);
  const totalItems = actions.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedActions = actions.slice(startIndex, endIndex);
  const startItem = totalItems > 0 ? startIndex + 1 : 0;
  const endItem = Math.min(endIndex, totalItems);

  // Reset to page 1 if current page becomes invalid (e.g., after changing items per page or data changes)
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
      // Show all pages if total is less than max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show first page
      pages.push(1);
      
      if (currentPage > 3) {
        pages.push("...");
      }
      
      // Show pages around current page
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

  const handleViewUpdate = (action: ActionRow) => {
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
              {paginatedActions.map((action) => (
                <tr key={action.customer}>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold ${action.color}`}
                      >
                        {action.initials}
                      </span>
                      <span className="font-medium text-[#2D2A32]">{action.customer}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-semibold text-[#f90404]">{action.rating}</td>
                  <td className="px-4 py-4 text-[#5b23b5]">{action.staff}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[action.status]}`}
                    >
                      {action.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">{action.duration}</td>
                  <td className="px-4 py-4 text-right">
                    <button
                      className="rounded-lg border border-[#9D4EDD] px-4 py-2 text-sm font-semibold text-[#9D4EDD]"
                      onClick={() => handleViewUpdate(action)}
                    >
                      View / Update
                    </button>
                  </td>
                </tr>
              ))}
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
      {isActionSidebarViewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#05031A]/70" onClick={handleCloseActionSidebarView} />
          <div className="relative z-10">
            <ActionSidebarView
              variant="modal"
              onClose={handleCloseActionSidebarView}
              selectedAction={selectedAction}
            />
          </div>
        </div>
      )}
    </section>
  );
}

