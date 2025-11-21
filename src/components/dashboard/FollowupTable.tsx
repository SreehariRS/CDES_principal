"use client";

import { useState, useEffect } from "react";
import { ActionSidebar } from "@/components/micropages/ActionSidebar";
import { ActionSidebar2 } from "@/components/micropages/ActionSidebar2";
import { ActionSidebar3 } from "@/components/micropages/ActionSidebar3";
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { followupRows } from "@/data/followupRows";

type ActiveModal = "none" | "actionSidebar" | "actionSidebar2" | "actionSidebar3";

export function FollowupTable() {
  const [activeModal, setActiveModal] = useState<ActiveModal>("none");
  const [selectedCustomer, setSelectedCustomer] = useState<{ customer: string; rating: number } | null>(null);
  const [selectedDateRange, setSelectedDateRange] = useState("today");
  const [selectedPerPage, setSelectedPerPage] = useState("5");
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate pagination values
  const itemsPerPage = parseInt(selectedPerPage, 10);
  const totalItems = followupRows.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedRows = followupRows.slice(startIndex, endIndex);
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

  const handleCreateNewAction = () => {
    setActiveModal("actionSidebar");
  };

  const handleCloseModal = () => {
    setActiveModal("none");
    setSelectedCustomer(null);
  };

  const handleCustomerSelected = (customer: { customer: string; rating: number }) => {
    setSelectedCustomer(customer);
    setActiveModal("actionSidebar2");
  };

  const handleOpenSummary = () => {
    setActiveModal("actionSidebar3");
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
                { label: "This Week", value: "week" },
                { label: "This Month", value: "month" },
              ]}
              value={selectedDateRange}
              onChange={setSelectedDateRange}
            />
            <button className="rounded-lg border border-[#9D4EDD] px-3 py-2 text-sm font-semibold text-[#9D4EDD]">
              Export
            </button>
          </div>
          <button
            className="rounded-lg bg-[#183883] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            onClick={handleCreateNewAction}
          >
            Create New Action
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E5E7EB] text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-[#6C6A73]">
              <tr>
                <th className="px-4 py-3">Customer Name</th>
                <th className="px-4 py-3">Mobile Number</th>
                <th className="px-4 py-3">Supervisor</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3">Issue Reported</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {paginatedRows.map((row) => (
                <tr key={row.customer}>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold ${row.color}`}
                      >
                        {row.initials}
                      </span>
                      <span className="font-medium text-[#2D2A32]">{row.customer}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-mono text-sm text-[#6C6A73]">{row.phone}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#9D4EDD] to-[#7B2CBF]" />
                      <span className="text-sm text-[#2D2A32]">{row.supervisor}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex text-base text-[#EFB700]">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <span key={index} className={index < row.rating ? "opacity-100" : "opacity-30"}>
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="font-semibold text-[#2D2A32]">
                        {row.rating.toFixed(1)}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-[#6C6A73]">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M11.5 10.5L15 14L13.5 15.5L10 12L11.5 10.5ZM6.5 11C8.43 11 10 9.43 10 7.5C10 5.57 8.43 4 6.5 4C4.57 4 3 5.57 3 7.5C3 9.43 4.57 11 6.5 11Z"
                          fill="#6C6A73"
                        />
                      </svg>
                      {row.issue}
                    </div>
                  </td>
                </tr>
              ))}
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
                onSelectCustomer={handleCustomerSelected}
                customers={followupRows.map(({ customer, rating }) => ({
                  customer,
                  rating,
                }))}
              />
            )}
            {activeModal === "actionSidebar2" && (
              <ActionSidebar2
                variant="modal"
                onClose={handleCloseModal}
                onSave={() => handleOpenSummary()}
                selectedCustomerName={selectedCustomer?.customer}
                selectedCustomerRating={selectedCustomer?.rating}
              />
            )}
            {activeModal === "actionSidebar3" && (
              <ActionSidebar3
                variant="modal"
                onClose={handleCloseModal}
                selectedCustomerName={selectedCustomer?.customer}
                selectedCustomerRating={selectedCustomer?.rating}
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}

