"use client";

import React, { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Label,
} from "recharts";
import { useDelightTrends } from "@/hooks/analytics";

interface ChartDataPoint {
  name: string;
  count?: number;
  rating?: number;
}

interface TrendCardProps {
  title: string;
  legendLabel: string;
  legendColor: string;
  children: React.ReactNode;
}

interface TooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

const CHART_CONFIG = {
  bar: {
    color: "#9D4EDD",
    size: 24,
  },
  line: {
    color: "#3CB371",
    strokeWidth: 3,
    dot: {
      r: 6,
      fill: "#fff",
      stroke: "#3CB371",
      strokeWidth: 3,
    },
    activeDot: {
      r: 8,
      fill: "#3CB371",
      stroke: "#fff",
      strokeWidth: 2,
    },
  },
  margin: { top: 40, right: 10, left: 30, bottom: 10 },
  cartesianGrid: {
    strokeDasharray: "3 3",
    vertical: false,
    stroke: "#E5E7EB",
  },
  axis: {
    tick: {
      fill: "#6C6A73",
      fontSize: 12,
    },
  },
  xAxis: {
    week: {
      height: 30,
      interval: 0,
    },
    month: {
      height: 30,
      interval: 0,
    },
  },
};

const CustomTooltip: React.FC<TooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const dataKey = payload[0].dataKey;
    const value = payload[0].value;
    const isFeedback = dataKey === "count";

    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-sm">
        <p className="font-semibold text-gray-800">{label}</p>
        <p className="text-sm text-gray-600">
          {isFeedback
            ? `Feedback Count: ${value}`
            : `Average Rating: ${value}/10`}
        </p>
      </div>
    );
  }
  return null;
};

// Helper function to check if a date is Sunday
const isSunday = (dateStr: string): boolean => {
  const date = new Date(dateStr);
  return date.getDay() === 0;
};

// Helper function to format date to day name
const formatToDay = (dateStr: string): string => {
  const date = new Date(dateStr);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[date.getDay()];
};

// Helper function to group dates into weeks for month view
const groupByWeek = (data: any[], dataKey: "count" | "avgRating") => {
  if (!data || data.length === 0) return [];
  
  // Filter out Sundays first
  const filteredData = data.filter(item => !isSunday(item.date));
  
  // Group by week number
  const weeks: { [key: number]: { total: number; count: number } } = {};
  
  filteredData.forEach(item => {
    const date = new Date(item.date);
    const weekNum = Math.ceil(date.getDate() / 7);
    
    if (!weeks[weekNum]) {
      weeks[weekNum] = { total: 0, count: 0 };
    }
    
    weeks[weekNum].total += item[dataKey];
    weeks[weekNum].count += 1;
  });
  
  // Convert to array format
  return Object.keys(weeks).map(weekNum => ({
    name: `Wk ${weekNum}`,
    value: dataKey === "avgRating" 
      ? Number((weeks[Number(weekNum)].total / weeks[Number(weekNum)].count).toFixed(1))
      : weeks[Number(weekNum)].total,
  }));
};

const getYAxisConfig = (type: "feedback" | "rating", suggestedMax?: number) => {
  if (type === "feedback") {
    const max = suggestedMax || 60;
    return {
      domain: [0, max],
      ticks: max === 60 ? [0, 15, 30, 45, 60] : [0, max / 4, max / 2, (3 * max) / 4, max],
    };
  }
  return {
    domain: [0, 10],
    ticks: [0, 2.5, 5, 7.5, 10],
  };
};

export function TrendsSection() {
  const [activePeriod, setActivePeriod] = useState<"Week" | "Month">("Week");
  
  // Map UI period to API period
  const apiPeriod = activePeriod === "Week" ? "this_week" : "this_month";
  
  // Fetch data from API
  const { data, isLoading, isError, refetch } = useDelightTrends({ period: apiPeriod });

  const handlePeriodChange = (period: "Week" | "Month") => {
    setActivePeriod(period);
  };

  const { 
    currentFeedbackData, 
    currentRatingData, 
    feedbackConfig, 
    ratingConfig, 
    xAxisConfig,
    isEmpty 
  } = useMemo(() => {
    if (!data) {
      return {
        currentFeedbackData: [],
        currentRatingData: [],
        feedbackConfig: getYAxisConfig("feedback", 60),
        ratingConfig: getYAxisConfig("rating"),
        xAxisConfig: CHART_CONFIG.xAxis.week,
        isEmpty: true,
      };
    }

    // Check if data is empty or all zeros
    const hasData = 
      data.feedbackCountTrend.some(item => !isSunday(item.date) && item.count > 0) ||
      data.averageRatingTrend.some(item => !isSunday(item.date) && item.avgRating > 0);

    if (!hasData) {
      return {
        currentFeedbackData: [],
        currentRatingData: [],
        feedbackConfig: getYAxisConfig("feedback", data.suggestedCountYAxisMax),
        ratingConfig: getYAxisConfig("rating"),
        xAxisConfig: CHART_CONFIG.xAxis[activePeriod.toLowerCase() as keyof typeof CHART_CONFIG.xAxis],
        isEmpty: true,
      };
    }

    // Transform data based on period
    let feedbackData: ChartDataPoint[];
    let ratingData: ChartDataPoint[];

    if (activePeriod === "Week") {
      // Filter out Sundays and format for week view
      feedbackData = data.feedbackCountTrend
        .filter(item => !isSunday(item.date))
        .map(item => ({
          name: formatToDay(item.date),
          count: item.count,
        }));

      ratingData = data.averageRatingTrend
        .filter(item => !isSunday(item.date))
        .map(item => ({
          name: formatToDay(item.date),
          rating: item.avgRating,
        }));
    } else {
      // Group by week for month view
      const feedbackWeeks = groupByWeek(data.feedbackCountTrend, "count");
      const ratingWeeks = groupByWeek(data.averageRatingTrend, "avgRating");

      feedbackData = feedbackWeeks.map(week => ({
        name: week.name,
        count: week.value,
      }));

      ratingData = ratingWeeks.map(week => ({
        name: week.name,
        rating: week.value,
      }));
    }

    return {
      currentFeedbackData: feedbackData,
      currentRatingData: ratingData,
      feedbackConfig: getYAxisConfig("feedback", data.suggestedCountYAxisMax),
      ratingConfig: getYAxisConfig("rating"),
      xAxisConfig: CHART_CONFIG.xAxis[activePeriod.toLowerCase() as keyof typeof CHART_CONFIG.xAxis],
      isEmpty: false,
    };
  }, [data, activePeriod]);

  // Dynamic Button Class Helper
  const getButtonClass = (period: "Week" | "Month") =>
    `px-4 py-1 transition-all duration-200 ${
      activePeriod === period
        ? "rounded-full bg-[#9D4EDD] font-medium text-white shadow-sm"
        : "text-[#6C6A73] hover:text-[#9D4EDD]"
    } ${isLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`;

  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.08)]">
      {/* Header Section */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-heading text-xl font-bold text-[#2D2A32]">
          Customer Delight Trends
        </h3>

        {/* Period Toggle Buttons */}
        <div className="rounded-full border border-[#E5E7EB] p-1 text-sm text-[#6C6A73]">
          <button
            className={getButtonClass("Week")}
            onClick={() => handlePeriodChange("Week")}
            disabled={isLoading}
            aria-pressed={activePeriod === "Week"}
            aria-label="Show weekly trends"
          >
            Week
          </button>
          <button
            className={getButtonClass("Month")}
            onClick={() => handlePeriodChange("Month")}
            disabled={isLoading}
            aria-pressed={activePeriod === "Month"}
            aria-label="Show monthly trends"
          >
            Month
          </button>
        </div>
      </div>

      {/* Error Display */}
      {isError && (
        <div className="mt-4 rounded-lg bg-red-50 p-4">
          <p className="text-sm text-red-800 mb-2">
            Failed to load trend data. Please try again.
          </p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="mt-6 flex items-center justify-center py-8">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#9D4EDD] border-t-transparent"></div>
          <span className="ml-2 text-sm text-[#6C6A73]">Loading data...</span>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && isEmpty && (
        <div className="mt-6 flex flex-col items-center justify-center py-12">
          <svg
            className="h-16 w-16 text-gray-300 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <p className="text-gray-500 text-base font-medium">No Data Available</p>
          <p className="text-gray-400 text-sm mt-1">
            There is no feedback data for the selected period
          </p>
        </div>
      )}

      {/* Charts Section */}
      {!isLoading && !isError && !isEmpty && (
        <div className="mt-6 space-y-8">
          <TrendCard
            title="Feedback Count per Day"
            legendLabel="Daily Feedback"
            legendColor="#9D4EDD"
          >
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={currentFeedbackData} margin={CHART_CONFIG.margin}>
                <CartesianGrid {...CHART_CONFIG.cartesianGrid} />
                <YAxis
                  tickLine={false}
                  tickFormatter={(value) => `${value}`}
                  domain={feedbackConfig.domain}
                  ticks={feedbackConfig.ticks}
                  orientation="left"
                  width={30}
                  tick={CHART_CONFIG.axis.tick}
                >
                  <Label
                    value="Feedback Count"
                    angle={-90}
                    position="left"
                    offset={25}
                    style={{
                      textAnchor: "middle",
                      fill: "#6C6A73",
                      fontSize: 12,
                    }}
                  />
                </YAxis>
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  interval={xAxisConfig.interval}
                  tick={CHART_CONFIG.axis.tick}
                  height={xAxisConfig.height}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.1)" }} />
                <Bar
                  dataKey="count"
                  fill={CHART_CONFIG.bar.color}
                  barSize={CHART_CONFIG.bar.size}
                />
              </BarChart>
            </ResponsiveContainer>
          </TrendCard>

          <TrendCard
            title="Average Delight Rating Trend"
            legendLabel="Average Rating"
            legendColor="#3CB371"
          >
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={currentRatingData} margin={CHART_CONFIG.margin}>
                <CartesianGrid {...CHART_CONFIG.cartesianGrid} />
                <YAxis
                  tickLine={false}
                  tickFormatter={(value) => `${value}`}
                  domain={ratingConfig.domain}
                  ticks={ratingConfig.ticks}
                  orientation="left"
                  width={30}
                  tick={CHART_CONFIG.axis.tick}
                >
                  <Label
                    value="Average Rating"
                    angle={-90}
                    position="left"
                    offset={25}
                    style={{
                      textAnchor: "middle",
                      fill: "#6C6A73",
                      fontSize: 12,
                    }}
                  />
                </YAxis>
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  interval={xAxisConfig.interval}
                  tick={CHART_CONFIG.axis.tick}
                  height={xAxisConfig.height}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ stroke: "rgba(0,0,0,0.1)", strokeWidth: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="rating"
                  stroke={CHART_CONFIG.line.color}
                  strokeWidth={CHART_CONFIG.line.strokeWidth}
                  dot={CHART_CONFIG.line.dot}
                  activeDot={CHART_CONFIG.line.activeDot}
                />
              </LineChart>
            </ResponsiveContainer>
          </TrendCard>
        </div>
      )}
    </div>
  );
}

function TrendCard({ title, children, legendLabel, legendColor }: TrendCardProps) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] p-4">
      <div className="flex items-center justify-between pb-2">
        <h4 className="font-body text-base font-semibold text-[#2D2A32]">
          {title}
        </h4>
      </div>
      {children}

      <div className="mt-4 flex items-center gap-2 text-sm text-[#6C6A73]">
        <span
          className="h-3 w-3 rounded-full"
          style={{ backgroundColor: legendColor }}
        />
        {legendLabel}
      </div>
    </div>
  );
}