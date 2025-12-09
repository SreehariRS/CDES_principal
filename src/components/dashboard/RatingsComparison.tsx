"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { useRatingsComparison } from "@/hooks/analytics";
import { Calendar } from "@/components/ui/calendar";
import { type DateRange } from "react-day-picker";
import { type AnalyticsOverviewParams } from "@/services/analytics";

const formatLabel = (label: string): string => {
  const breakPatterns = [
    { pattern: / & /g, replacement: " &\n" },
    { pattern: / Explanation/g, replacement: "\nExplanation" },
    { pattern: / Resolution/g, replacement: "\nResolution" },
    { pattern: / Courtesy/g, replacement: "\nCourtesy" },
  ];

  let formatted = label;
  breakPatterns.forEach(({ pattern, replacement }) => {
    formatted = formatted.replace(pattern, replacement);
  });

  if (!formatted.includes('\n') && formatted.length > 12) {
    const words = formatted.split(' ');
    if (words.length > 1) {
      const midPoint = Math.ceil(words.length / 2);
      formatted = words.slice(0, midPoint).join(' ') + '\n' + words.slice(midPoint).join(' ');
    }
  }

  return formatted;
};

const getPerformanceBandColor = (performanceBand: string, rating: number): string => {
  // Use rating as fallback if performance band is not recognized
  if (rating >= 9) return "#3CB371"; // Excellent (green)
  if (rating >= 6) return "#EFB700"; // Satisfactory (yellow)
  return "#E63946"; // Needs Attention (red)
};

const getInsightColor = (text: string): string => {
  if (text.toLowerCase().includes('outstanding') || text.toLowerCase().includes('excellent') || text.toLowerCase().includes('highest')) {
    return "text-[#3CB371]";
  }
  if (text.toLowerCase().includes('critical') || text.toLowerCase().includes('needs attention') || text.toLowerCase().includes('lowest') || text.toLowerCase().includes('priority risk')) {
    return "text-[#E63946]";
  }
  if (text.toLowerCase().includes('variation') || text.toLowerCase().includes('balance') || text.toLowerCase().includes('overall')) {
    return "text-[#F97316]";
  }
  return "text-[#3CB371]";
};

const chartData = [
  { name: "Recommend Us?", value: 9.0, color: "#3CB371", fullName: "You Recommend Us?" },
  { name: "Bill\nExplanation", value: 6.9, color: "#EFB700", fullName: "Bill Explanation" },
  { name: "Clean &\nFinish", value: 9.1, color: "#3CB371", fullName: "Clean & Finish" },
  { name: "Complaint\nResolution", value: 7.6, color: "#EFB700", fullName: "Complaint Resolution" },
  { name: "Supervisor\nCourtesy", value: 5.2, color: "#E63946", fullName: "Supervisor Courtesy" },
];

const insights = [
  { text: "Highest Performing Experience Area: Clean & Finish - 9.1 (Excellent)", color: "text-[#3CB371]" },
  { text: "Experience Balance Indicator: Variation between highest and lowest rating: 3.9 points", color: "text-[#F97316]" },
  { text: "Customer Delight Strength: 3 out of 5 areas rated “Satisfactory” or above (≥6)", color: "text-[#3CB371]" },
  { text: "Lowest Performing Experience Area: Supervisor Courtesy - 5.2 (Needs Attention)", color: "text-[#E63946]" },
  { text: "Priority Risk Category: Staff Courtesy and Complaint Resolution", color: "text-[#E63946]" },
  { text: "Overall Experience Index: Average of all ratings: 7.4 (Satisfactory)", color: "text-[#F97316]" },
];

const dateRangeOptions = [
  { label: "Today", value: "today" },
  { label: "Yesterday", value: "yesterday" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
  { label: "Custom Date", value: "Custom Date" },
];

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

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const dataItem = payload[0].payload;
    return (
      <div className="bg-white p-3 border border-[#E9D5FF] rounded-lg shadow-sm">
        <p className="text-[#6B7280] text-sm font-medium">{dataItem?.fullName || label.replace(/\n/g, ' ')}</p>
        <p className="text-[#2D2A32] font-semibold">
          Rating: {payload[0].value}
        </p>
      </div>
    );
  }
  return null;
};

const CustomBarLabel = ({ x, y, width, value }: any) => {
  return (
    <text 
      x={x + width / 2} 
      y={y - 8} 
      fill="#2D2A32" 
      textAnchor="middle" 
      className="font-heading text-lg font-bold"
    >
      {value.toFixed(1)}
    </text>
  );
};

const CustomXAxisTick = ({ x, y, payload }: any) => {
  const lines = payload.value.split('\n');
  
  return (
    <g transform={`translate(${x},${y})`}>
      {lines.map((line: string, index: number) => (
        <text
          key={index}
          x={0}
          y={index * 12 + 5}
          textAnchor="middle"
          fill="#6C6A73"
          fontSize={12}
          fontWeight={500}
        >
          {line}
        </text>
      ))}
    </g>
  );
};

import { useDashboardStore } from "@/store/useDashboardStore";

export function RatingsComparison() {
  const { globalFilter } = useDashboardStore();
  const [selectedRange, setSelectedRange] = useState<string>(dateRangeOptions[0].value);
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
      setSelectedRange("Custom Date");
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
      setSelectedRange(mappedFilter);
    }
  }, [globalFilter]);

  const apiParams = useMemo<AnalyticsOverviewParams>(() => {
    if (selectedRange === "Custom Date" && dateRange?.from && dateRange?.to) {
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
    } else if (selectedRange !== "Custom Date") {
      setDateValidationError(null);
      return {
        period: filterToPeriod[selectedRange] || "today",
      };
    }
    setDateValidationError(null);
    return {
      period: "today",
    };
  }, [selectedRange, dateRange]);

  const { data, isLoading, error } = useRatingsComparison(apiParams);

  const handleCustomDateClick = () => {
    setSelectedRange("Custom Date");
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

  const chartData = useMemo(() => {
    if (!data?.ratings) return [];

    return data.ratings.map((rating) => ({
      name: formatLabel(rating.label),
      value: rating.avgRating,
      color: getPerformanceBandColor(rating.performanceBand, rating.avgRating),
      fullName: rating.label,
    }));
  }, [data]);

  const insights = useMemo(() => {
    if (!data?.auditInsights) return [];

    const auditInsights = data.auditInsights;
    const insightList = [
      auditInsights.highestPerformingArea,
      auditInsights.experienceBalanceIndicator,
      auditInsights.customerDelightStrength,
      auditInsights.priorityRiskCategory,
      auditInsights.overallExperienceIndex,
    ];

    if (auditInsights.additionalInsights && auditInsights.additionalInsights !== "AI insights will be available in the next update") {
      insightList.push(auditInsights.additionalInsights);
    }

    return insightList.map((text) => ({
      text,
      color: getInsightColor(text),
    }));
  }, [data]);

  if (isLoading) {
    return (
      <div className="flex h-full flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]">
        <div className="flex items-start justify-between gap-4 pb-6">
          <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
          <div className="h-10 w-32 bg-gray-200 rounded animate-pulse" />
        </div>
        <div className="h-64 w-full bg-gray-200 rounded animate-pulse mb-4" />
        <div className="h-32 bg-gray-200 rounded animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full flex-col rounded-2xl border border-red-200 bg-red-50 p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]">
        <div className="flex flex-col items-center justify-center min-h-[300px]">
          <p className="text-lg font-semibold text-red-800 mb-2">Failed to load ratings comparison data</p>
          <p className="text-sm text-red-600">
            {error instanceof Error ? error.message : "An unexpected error occurred"}
          </p>
        </div>
      </div>
    );
  }

  if (!chartData || chartData.length === 0) {
    return (
      <div className="flex h-full flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]">
        <div className="flex flex-col items-center justify-center min-h-[300px]">
          <p className="text-lg font-semibold text-[#6C6A73]">No ratings data available</p>
          <p className="text-sm text-[#6C6A73] mt-2">Please check back later</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]">
      <div className="flex items-start justify-between gap-4 pb-6">
        <div>
          <h3 className="font-heading text-xl font-bold text-[#2D2A32]">
            Customer Ratings Comparison
          </h3>
          <p className="text-sm text-[#6C6A73]">Daily Overview</p>
        </div>
        <div ref={dropdownRef} className="relative">
          <SimpleDropdown
            options={dateRangeOptions}
            value={selectedRange}
            onChange={(value) => {
              if (value === "Custom Date") {
                handleCustomDateClick();
              } else {
                setSelectedRange(value);
                setIsCalendarOpen(false);
              }
            }}
            menuClassName="z-50"
            customLabel={selectedRange === "Custom Date" && dateRange?.from && dateRange?.to
              ? `${formatDisplayDate(dateRange.from)} - ${formatDisplayDate(dateRange.to)}`
              : undefined}
          />
          {dateValidationError && (
            <div className="absolute right-0 top-full mt-1 rounded bg-red-50 border border-red-200 px-2 py-1 text-xs text-red-600">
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
      
      {/* Recharts Bar Chart */}
      <div className="h-64 w-full pb-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 30, right: 20, left: 20, bottom: 40 }}
            barSize={48}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              vertical={false}
              stroke="#F3F4F6"
            />
            <XAxis 
              dataKey="name"
              axisLine={false}
              tickLine={false}
              interval={0}
              tick={<CustomXAxisTick />}
              height={60}
            />
            <YAxis 
              domain={[0, 10]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6C6A73' }}
              tickCount={6}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="value" 
              radius={[8, 8, 0, 0]}
              label={<CustomBarLabel />}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-6 pb-6 text-xs text-[#6C6A73]">
        <Legend label="1-5 Needs Attention" color="#E63946" />
        <Legend label="6-8 Satisfactory" color="#EFB700" />
        <Legend label="9-10 Excellent" color="#3CB371" />
      </div>
      <div className="rounded-xl border border-[#E0D9F5] bg-[#FAF9FF] p-4 shadow-inner">
        <h4 className="pb-3 font-body text-sm font-semibold text-[#5A189A]">
          Audit Insights - Based on Question Rating Comparison
        </h4>
        <div className="grid gap-3 md:grid-cols-2">
          {insights.map((insight, index) => (
            <p key={`insight-${index}`} className={`flex items-start gap-2 text-sm ${insight.color}`}>
              <span className="font-semibold text-[#2D2A32]">{index + 1}.</span>
              <span>{insight.text}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function Legend({ label, color }: { label: string; color: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="h-3 w-5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}