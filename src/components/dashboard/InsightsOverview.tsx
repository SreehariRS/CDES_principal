"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { Section } from "./Section";
import { Calendar } from "@/components/ui/calendar";
import { type DateRange } from "react-day-picker";
import { type AnalyticsOverviewParams } from "@/services/analytics";
import { useDashboardStore } from "@/store/useDashboardStore";

const filters = ["Today", "Yesterday", "This Week", "This Month", "Custom Date"];

const filterToPeriod: Record<string, AnalyticsOverviewParams["period"]> = {
  "Today": "today",
  "Yesterday": "yesterday",
  "This Week": "this_week",
  "This Month": "this_month",
};

const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDisplayDate = (date: Date): string => {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

export function InsightsOverview({ 
  onFilterChange 
}: { 
  onFilterChange?: (params: AnalyticsOverviewParams) => void 
}) {
  const { setGlobalFilter } = useDashboardStore();
  const [selectedFilter, setSelectedFilter] = useState(filters[0]); 
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [showFutureDateWarning, setShowFutureDateWarning] = useState(false);
  const filtersContainerRef = useRef<HTMLDivElement>(null);

  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: new Date(),
  });

  const apiParams = useMemo<AnalyticsOverviewParams>(() => {
    if (selectedFilter === "Custom Date" && dateRange?.from && dateRange?.to) {
      return {
        period: "custom",
        from: formatDate(dateRange.from),
        to: formatDate(dateRange.to),
      };
    } else if (selectedFilter !== "Custom Date") {
      return {
        period: filterToPeriod[selectedFilter],
      };
    }
    return {
      period: "today",
    };
  }, [selectedFilter, dateRange]);

  useEffect(() => {
    setGlobalFilter(apiParams);
    onFilterChange?.(apiParams);
  }, [apiParams, onFilterChange, setGlobalFilter]);

  const handleCustomDateClick = () => {
    setSelectedFilter("Custom Date");
    setIsCalendarOpen(true);
  };

  const handleCloseCalendar = () => {
    setIsCalendarOpen(false);
    setShowFutureDateWarning(false);
  };

  const handleDayClick = (day: Date) => {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (day > today) {
      setShowFutureDateWarning(true);
      setTimeout(() => setShowFutureDateWarning(false), 3000);
    }
  };



  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isCalendarOpen &&
        filtersContainerRef.current &&
        !filtersContainerRef.current.contains(event.target as Node)
      ) {
        handleCloseCalendar();
      }
    };

    if (isCalendarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isCalendarOpen]);

  return (
    <Section className="bg-white py-4">
      {/* Header Section */}
      <div className="flex flex-col gap-4 border-b border-[#9D4EDD33] pb-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
          <h2 className="font-heading text-lg font-bold text-[#2D2A32]">
            Insights Overview
          </h2>

          <div ref={filtersContainerRef} className="relative flex flex-wrap rounded-lg border border-[#D1D5DB]">
            {filters.map((label, index) => {
              const isActive = selectedFilter === label;
              const isCustomDate = label === "Custom Date";

              return (
                <div key={label} className="relative">
                  <button
                    onClick={() => {
                      if (isCustomDate) {
                        handleCustomDateClick();
                      } else {
                        setSelectedFilter(label);
                        setIsCalendarOpen(false);
                      }
                    }}
                    className={[
                      "px-4 py-2 text-sm transition",
                      isActive
                        ? "bg-[#183883] font-semibold text-white"
                        : "text-[#2D2A32] hover:bg-[#F9FAFB]",
                      index === 0 ? "rounded-l-lg" : "",
                      index === filters.length - 1 ? "rounded-r-lg" : "",
                      index !== 0 ? "border-l border-[#D1D5DB]" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    type="button"
                    aria-pressed={isActive}
                  >
                    {isCustomDate && selectedFilter === "Custom Date" && dateRange?.from && dateRange?.to
                      ? `${formatDisplayDate(dateRange.from)} - ${formatDisplayDate(dateRange.to)}`
                      : label}
                  </button>
                  {isCustomDate && isCalendarOpen && (
                    <div className="absolute left-0 top-full z-50 mt-2">
                      <div className="rounded-lg border bg-white shadow-sm">
                        <Calendar
                          mode="range"
                          defaultMonth={dateRange?.from}
                          selected={dateRange}
                          onSelect={setDateRange}
                          numberOfMonths={2}
                          disabled={{ after: new Date() }}
                          onDayClick={handleDayClick}
                          className="rounded-lg p-3"
                        />
                        {showFutureDateWarning && (
                          <div className="border-t border-[#E5E7EB] px-3 py-2">
                            <p className="text-xs text-amber-600">
                              ⚠ Future dates cannot be selected.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg bg-[#183883] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M7 0L9.5 2.5H8V6H6V2.5H4.5L7 0ZM2 4V12H12V4H10V6H4V4H2Z"
                fill="white"
              />
            </svg>
            Export Report
          </button>

          <button
            className="rounded-md p-2 transition hover:bg-[#F9FAFB]"
            aria-label="Refresh data"
            type="button"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M8 0C3.58 0 0 3.58 0 8s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"
                fill="#6C6A73"
              />
              <path d="M8.5 4H7v5l4.25 2.5.75-1.25L8.5 8.5V4z" fill="#6C6A73" />
            </svg>
          </button>
        </div>
      </div>
    </Section>
  );
}
