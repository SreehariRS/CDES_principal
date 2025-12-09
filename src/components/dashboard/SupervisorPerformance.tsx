"use client";

import { useState, useMemo, useRef, useEffect } from "react";

import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { getUniqueKey } from "@/utils/reactKeys";
import { useSupervisorPerformance } from "@/hooks/analytics";
import { Calendar } from "@/components/ui/calendar";
import { type DateRange } from "react-day-picker";
import { type AnalyticsOverviewParams } from "@/services/analytics";

const getPerformanceVariant = (performanceBand: string, rank: number): { variant: string; badge?: string } => {
  if (rank === 1) {
    return { variant: "featured", badge: "🏅" };
  }
  
  const band = performanceBand.toLowerCase();
  if (band === "outstanding" || band === "excellent") {
    return { variant: "green" };
  }
  if (band === "good" || band === "satisfactory") {
    return { variant: "yellow" };
  }
  if (band === "needs_attention" || band === "critical" || band === "below_average") {
    return { variant: "red" };
  }
  
  return { variant: "green" };
};

const getInsightColor = (performanceBand: string): string => {
  const band = performanceBand.toLowerCase();
  if (band === "outstanding" || band === "excellent") {
    return "#3CB371";
  }
  if (band === "good" || band === "satisfactory") {
    return "#EFB700";
  }
  if (band === "needs_attention" || band === "critical" || band === "below_average") {
    return "#E63946";
  }
  return "#3CB371";
};

const filterToPeriod: Record<string, AnalyticsOverviewParams["period"]> = {
  "today": "today",
  "yesterday": "yesterday",
  "week": "this_week",
  "month": "this_month",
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

import { useDashboardStore } from "@/store/useDashboardStore";

export function SupervisorPerformance() {
  const { globalFilter } = useDashboardStore();
  const [selectedDateRange, setSelectedDateRange] = useState("today");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [dateValidationError, setDateValidationError] = useState<string | null>(null);

  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: new Date(),
  });
  const [showFutureDateWarning, setShowFutureDateWarning] = useState(false);

  useEffect(() => {
    if (globalFilter.period === "custom" && globalFilter.from && globalFilter.to) {
      setSelectedDateRange("Custom Date");
      setDateRange({
        from: new Date(globalFilter.from),
        to: new Date(globalFilter.to),
      });
    } else {
      const periodToFilter: Record<string, string> = {
        "today": "today",
        "yesterday": "yesterday",
        "this_week": "week",
        "this_month": "month",
      };
      const mappedFilter = periodToFilter[globalFilter.period] || "today";
      setSelectedDateRange(mappedFilter);
    }
  }, [globalFilter]);

  // Build API params based on selected filter
  const apiParams = useMemo<AnalyticsOverviewParams>(() => {
    if (selectedDateRange === "Custom Date" && dateRange?.from && dateRange?.to) {
      if (dateRange.from > dateRange.to) {
        setDateValidationError("Start date must be before or equal to end date");
        return { period: "today" };
      }
      setDateValidationError(null);
      return {
        period: "custom",
        from: formatDate(dateRange.from),
        to: formatDate(dateRange.to),
      };
    } else if (selectedDateRange !== "Custom Date") {
      setDateValidationError(null);
      return {
        period: filterToPeriod[selectedDateRange] || "today",
      };
    }
    setDateValidationError(null);
    return {
      period: "today",
    };
  }, [selectedDateRange, dateRange]);

  const { data, isLoading, error } = useSupervisorPerformance(apiParams);

  const handleCustomDateClick = () => {
    setSelectedDateRange("Custom Date");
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
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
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

  const supervisors = useMemo(() => {
    if (!data?.supervisors) return [];

    return data.supervisors.map((supervisor) => {
      const { variant, badge } = getPerformanceVariant(supervisor.performanceBand, supervisor.rank);
      return {
        supervisorId: supervisor.supervisorId,
        name: supervisor.name,
        role: supervisor.role,
        rating: supervisor.avgRating.toFixed(1),
        variant,
        badge,
        rank: supervisor.rank,
      };
    });
  }, [data]);

  const supervisorInsights = useMemo(() => {
    if (!data?.supervisors) return [];

    return data.supervisors.map((supervisor) => ({
      supervisorId: supervisor.supervisorId,
      color: getInsightColor(supervisor.performanceBand),
      text: `${supervisor.name} (${supervisor.avgRating.toFixed(1)}) - ${supervisor.auditInsight}`,
    }));
  }, [data]);

  // Loading state
  if (isLoading) {
    return (
      <div className="flex h-full max-h-[700px] flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-5 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]">
        <div className="flex items-center justify-between gap-4 pb-3">
          <div className="h-6 w-48 bg-gray-200 rounded animate-pulse" />
          <div className="h-10 w-32 bg-gray-200 rounded animate-pulse" />
        </div>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-16 bg-gray-200 rounded-xl animate-pulse" />
          ))}
          <div className="h-32 bg-gray-200 rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full max-h-[700px] flex-col rounded-2xl border border-red-200 bg-red-50 p-5 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]">
        <div className="flex flex-col items-center justify-center min-h-[300px]">
          <p className="text-lg font-semibold text-red-800 mb-2">Failed to load supervisor performance data</p>
          <p className="text-sm text-red-600">
            {error instanceof Error ? error.message : "An unexpected error occurred"}
          </p>
        </div>
      </div>
    );
  }

  if (!supervisors || supervisors.length === 0) {
    return (
      <div className="flex h-full max-h-[700px] flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-5 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]">
        <div className="flex items-center justify-between gap-4 pb-3">
          <h3 className="font-heading text-lg font-bold text-[#2D2A32]">
            Supervisor Performance Index
          </h3>
          <div ref={dropdownRef} className="relative">
            <SimpleDropdown
              options={[
                { label: "Today", value: "today" },
                { label: "Yesterday", value: "yesterday" },
                { label: "This Week", value: "week" },
                { label: "This Month", value: "month" },
                { label: "Custom Date", value: "Custom Date" },
              ]}
              value={selectedDateRange}
              onChange={(value) => {
                if (value === "Custom Date") {
                  handleCustomDateClick();
                } else {
                  setSelectedDateRange(value);
                  setIsCalendarOpen(false);
                }
              }}
              customLabel={selectedDateRange === "Custom Date" && dateRange?.from && dateRange?.to
                ? `${formatDisplayDate(dateRange.from)} - ${formatDisplayDate(dateRange.to)}`
                : undefined}
            />
            {dateValidationError && (
              <div className="absolute right-0 top-full mt-1 rounded bg-red-50 border border-red-200 px-2 py-1 text-xs text-red-600 z-40">
                {dateValidationError}
              </div>
            )}
            {isCalendarOpen && (
              <div className="absolute right-0 top-full z-50 mt-2">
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
        </div>
        <div className="flex flex-col items-center justify-center min-h-[300px]">
          <p className="text-lg font-semibold text-[#6C6A73]">No supervisor data available</p>
          <p className="text-sm text-[#6C6A73] mt-2">Please check back later</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full max-h-[700px] flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-5 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]">
      <div className="flex items-center justify-between gap-4 pb-3">
        <h3 className="font-heading text-lg font-bold text-[#2D2A32]">
          Supervisor Performance Index
        </h3>
        <div ref={dropdownRef} className="relative">
          <SimpleDropdown
            options={[
              { label: "Today", value: "today" },
              { label: "Yesterday", value: "yesterday" },
              { label: "This Week", value: "week" },
              { label: "This Month", value: "month" },
              { label: "Custom Date", value: "Custom Date" },
            ]}
            value={selectedDateRange}
            onChange={(value) => {
              if (value === "Custom Date") {
                handleCustomDateClick();
              } else {
                setSelectedDateRange(value);
                setIsCalendarOpen(false);
              }
            }}
            customLabel={selectedDateRange === "Custom Date" && dateRange?.from && dateRange?.to
              ? `${formatDisplayDate(dateRange.from)} - ${formatDisplayDate(dateRange.to)}`
              : undefined}
          />
          {dateValidationError && (
            <div className="absolute right-0 top-full mt-1 rounded bg-red-50 border border-red-200 px-2 py-1 text-xs text-red-600 z-40">
              {dateValidationError}
            </div>
          )}
          {isCalendarOpen && (
            <div className="absolute right-0 top-full z-50 mt-2">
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
      </div>
      <div className="space-y-3 overflow-y-auto scrollbar-hide">
        <div className="space-y-2.5">
          {supervisors.map((supervisor) => (
            <SupervisorCard key={supervisor.supervisorId || supervisor.name} {...supervisor} />
          ))}
        </div>
        <div className="rounded-2xl border border-[#9D4EDD33] bg-gradient-to-br from-[#F3E9FE] to-[#FAF5FF] p-3.5">
          <h4 className="font-body text-sm font-semibold text-[#5A189A]">
            Audit Insights - Based on Supervisor Ratings
          </h4>
          <div className="mt-3 max-h-40 space-y-2.5 overflow-y-auto scrollbar-hide">
            {supervisorInsights.map((insight) => (
              <p key={`insight-${insight.supervisorId}`} className="flex items-start gap-2.5 text-sm text-[#2D2A32]">
                <span
                  className="mt-1 h-3 w-3 flex-shrink-0 rounded"
                  style={{ backgroundColor: insight.color }}
                />
                {insight.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

type SupervisorProps = {
  supervisorId?: string;
  name: string;
  role: string;
  rating: string;
  variant: string;
  badge?: string;
  rank?: number;
};

function SupervisorCard({
  name,
  role,
  rating,
  variant,
  badge,
  rank,
}: SupervisorProps) {
  const variants = {
    featured:
      "bg-gradient-to-br from-[#5A189A] via-[#7B2CBF] to-[#9D4EDD] text-white shadow-[0px_4px_12px_rgba(90,24,154,0.3)]",
    green: "bg-[#E8F9EE] border border-[#3CB37133] text-[#2D2A32]",
    yellow: "bg-[#FFF7E6] border border-[#EFB70033] text-[#2D2A32]",
    red: "bg-[#FFE5E8] border border-[#E6394633] text-[#2D2A32]",
  } as const;

  return (
    <div
      className={`flex items-center gap-3.5 rounded-xl px-4 py-3 ${
        variants[variant as keyof typeof variants]
      }`}
    >
      {variant === "featured" ? (
        <span className="text-2xl" aria-hidden="true">
          {badge}
        </span>
      ) : (
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white ${
            variant === "green"
              ? "bg-[#3CB371]"
              : variant === "yellow"
                ? "bg-[#EFB700]"
                : "bg-[#E63946]"
          }`}
        >
          {rank}
        </span>
      )}
      <div className="flex flex-1 flex-col">
        <span className={`font-body text-base font-semibold ${variant === "featured" ? "text-white" : "text-[#2D2A32]"}`}>
          {name}
        </span>
        <span
          className={`text-sm ${
            variant === "featured" ? "text-white/80" : "text-[#6C6A73]"
          }`}
        >
          {role}
        </span>
      </div>
      <span
        className={`font-heading text-2xl font-bold ${
          variant === "featured"
            ? "text-white"
            : variant === "yellow"
              ? "text-[#EFB700]"
              : variant === "red"
                ? "text-[#E63946]"
                : "text-[#2D2A32]"
        }`}
      >
        {rating}
      </span>
    </div>
  );
}