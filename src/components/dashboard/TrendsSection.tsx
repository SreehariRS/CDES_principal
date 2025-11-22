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

const MOCK_DATA = {
  week: {
    feedback: [
      { name: "Mon", count: 12 },
      { name: "Tue", count: 15 },
      { name: "Wed", count: 9 },
      { name: "Thu", count: 19 },
      { name: "Fri", count: 14 },
      { name: "Sat", count: 22 },
      { name: "Sun", count: 16 },
    ],
    rating: [
      { name: "Mon", rating: 6.5 },
      { name: "Tue", rating: 8.7 },
      { name: "Wed", rating: 7.3 },
      { name: "Thu", rating: 8.0 },
      { name: "Fri", rating: 8.0 },
      { name: "Sat", rating: 7.2 },
      { name: "Sun", rating: 8.8 },
    ],
  },
  month: {
    feedback: [
      { name: "Wk 1", count: 100 },
      { name: "Wk 2", count: 120 },
      { name: "Wk 3", count: 90 },
      { name: "Wk 4", count: 150 },
    ],
    rating: [
      { name: "Wk 1", rating: 7.2 },
      { name: "Wk 2", rating: 8.5 },
      { name: "Wk 3", rating: 8.4 },
      { name: "Wk 4", rating: 9.1 },
    ],
  },
};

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
  // UPDATED: Increased top margin from 10 to 40 for top Y-axis padding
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

const getYAxisConfig = (type: "feedback" | "rating", period: "Week" | "Month") => {
  if (type === "feedback") {

    return {
      domain: period === "Week" ? [0, 30] : [0, 160],
      ticks: period === "Week" ? [0, 10, 20, 30] : [0, 40, 80, 120, 160],
    };
  }
  return {
    domain: [0, 10],
    ticks: [0, 5, 10],
  };
};

export function TrendsSection() {
  const [activePeriod, setActivePeriod] = useState<"Week" | "Month">("Week");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePeriodChange = async (period: "Week" | "Month") => {
    setLoading(true);
    setError(null);
    try {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 300)); 
      setActivePeriod(period);
    } catch (err) {
      setError("Failed to load trend data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const { currentFeedbackData, currentRatingData, feedbackConfig, ratingConfig, xAxisConfig } =
    useMemo(() => {
      const dataKey = activePeriod.toLowerCase() as keyof typeof MOCK_DATA;
      return {
        currentFeedbackData: MOCK_DATA[dataKey].feedback,
        currentRatingData: MOCK_DATA[dataKey].rating,
        feedbackConfig: getYAxisConfig("feedback", activePeriod),
        ratingConfig: getYAxisConfig("rating", activePeriod),
        xAxisConfig: CHART_CONFIG.xAxis[activePeriod.toLowerCase() as keyof typeof CHART_CONFIG.xAxis],
      };
    }, [activePeriod]);

  // Dynamic Button Class Helper
  const getButtonClass = (period: "Week" | "Month") =>
    `px-4 py-1 transition-all duration-200 ${
      activePeriod === period
        ? "rounded-full bg-[#9D4EDD] font-medium text-white shadow-sm"
        : "text-[#6C6A73] hover:text-[#9D4EDD]"
    } ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`;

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
            disabled={loading}
            aria-pressed={activePeriod === "Week"}
            aria-label="Show weekly trends"
          >
            Week
          </button>
          <button
            className={getButtonClass("Month")}
            onClick={() => handlePeriodChange("Month")}
            disabled={loading}
            aria-pressed={activePeriod === "Month"}
            aria-label="Show monthly trends"
          >
            Month
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="mt-4 rounded-lg bg-red-50 p-3">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="mt-6 flex items-center justify-center py-8">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#9D4EDD] border-t-transparent"></div>
          <span className="ml-2 text-sm text-[#6C6A73]">Loading data...</span>
        </div>
      )}

      {/* Charts Section */}
      {!loading && (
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