"use client"

import { useMemo } from "react";
import { Section } from "./Section";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useCSITrend } from "@/hooks/analytics";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const formatDateToDay = (dateString: string): string => {
  const date = new Date(dateString);
  const dayIndex = date.getDay();
  return weekdays[dayIndex];
};

const isSunday = (dateString: string): boolean => {
  const date = new Date(dateString);
  return date.getDay() === 0;
};

const formatDateForDisplay = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

interface ChartDataPoint {
  day: string;
  rating: number;
  date: string;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const dataPoint = payload[0].payload as ChartDataPoint;
    return (
      <div className="bg-white p-3 border border-[#E9D5FF] rounded-lg shadow-sm">
        <p className="text-[#6B7280] text-sm">{formatDateForDisplay(dataPoint.date)}</p>
        <p className="text-[#9D4EDD] font-semibold">
          {`CSI Score: ${payload[0].value}`}
        </p>
      </div>
    );
  }
  return null;
};

const CustomDot = (props: any) => {
  const { cx, cy } = props;
  return (
    <circle 
      cx={cx} 
      cy={cy} 
      r={5} 
      fill="#9D4EDD" 
      stroke="#fff" 
      strokeWidth={2}
    />
  );
};

const CustomLegend = (props: any) => {
    const { payload } = props;
    return (
        <div className="flex justify-center mt-4 text-sm text-[#1E293B]">
            {payload.map((entry: any, index: number) => (
                <div key={`item-${index}`} className="flex items-center gap-2">
                    <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#9D4EDD]" />
                    {entry.value === 'rating' ? 'Customer Delight Rating' : entry.value}
                </div>
            ))}
        </div>
    );
};

import { useDashboardStore } from "@/store/useDashboardStore";

export function ChartSection() {
  const { globalFilter } = useDashboardStore();
  // Force "this_week" filter for CSI chart as per requirement
  const { data, isLoading, error } = useCSITrend({ ...globalFilter, period: "this_week" });

  const chartData = useMemo(() => {
    if (!data?.trend) return [];

    const filteredData = data.trend
      .filter((point) => !isSunday(point.date))
      .map((point) => ({
        day: formatDateToDay(point.date),
        rating: point.score,
        date: point.date,
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return filteredData;
  }, [data]);

  const csiScore = useMemo(() => {
    if (data?.score !== undefined) return data.score;
    if (chartData && chartData.length > 0) {
      return chartData[chartData.length - 1]?.rating;
    }
    return 0;
  }, [data, chartData]);

  const getPerformanceBand = (): { text: string; color: string } => {
    if (data?.performanceBandLabel) {
      const label = data.performanceBandLabel;
      const bandColors: Record<string, string> = {
        "Outstanding": "text-[#10B981]",
        "Good": "text-[#34D399]",
        "Satisfactory": "text-[#F59E0B]",
        "Needs Attention": "text-[#E63946]",
        "No Data": "text-[#6B7280]",
        "Critical": "text-[#E63946]",
      };
      
      const color = Object.keys(bandColors).find(key => 
        label.toLowerCase().includes(key.toLowerCase())
      ) || "text-[#6B7280]";
      
      return { text: label, color: bandColors[color] || "text-[#6B7280]" };
    }
    
    if (csiScore >= 9) return { text: "Outstanding Performance", color: "text-[#10B981]" };
    if (csiScore >= 7) return { text: "Good Performance", color: "text-[#34D399]" };
    if (csiScore >= 5) return { text: "Satisfactory Performance", color: "text-[#F59E0B]" };
    if (csiScore > 0) return { text: "Needs Attention", color: "text-[#E63946]" };
    return { text: "No Data", color: "text-[#6B7280]" };
  };

  const performanceBand = getPerformanceBand();

  // Loading state
  if (isLoading) {
    return (
      <Section className="p-0">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <div className="h-8 w-64 bg-gray-200 rounded animate-pulse" />
            <div className="h-12 w-32 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="flex flex-col gap-8 lg:flex-row">
            <div className="flex w-full max-w-xs flex-col items-center gap-4 border-r border-[#E5E7EB] pr-6">
              <div className="h-24 w-24 bg-gray-200 rounded animate-pulse" />
              <div className="h-16 w-20 bg-gray-200 rounded animate-pulse" />
              <div className="h-2 w-full bg-gray-200 rounded animate-pulse" />
            </div>
            <div className="flex-1 pl-4">
              <div className="h-6 w-48 bg-gray-200 rounded animate-pulse mb-4" />
              <div className="h-[250px] w-full bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </Section>
    );
  }

  // Error state
  if (error) {
    return (
      <Section className="p-0">
        <div className="rounded-3xl border border-red-200 bg-red-50 p-6 shadow-xl">
          <div className="flex flex-col items-center justify-center min-h-[300px]">
            <p className="text-lg font-semibold text-red-800 mb-2">Failed to load CSI data</p>
            <p className="text-sm text-red-600">
              {error instanceof Error ? error.message : "An unexpected error occurred"}
            </p>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section className="p-0">
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl">
        <div className="flex justify-between items-start mb-6">
            <h3 className="font-sans text-3xl font-bold text-[#1E293B]">
                Customer Satisfaction Index (CSI)
            </h3>
            <div className="text-right">
                <p className="text-sm text-[#9CA3AF] font-medium">Rating Calculation</p>
                <p className="text-sm text-[#9CA3AF]">Average of all customer ratings 1-10</p>
            </div>
        </div>
        
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="flex w-full max-w-xs flex-col items-center gap-4 pr-6">
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-1 text-5xl">
                <span className="text-[#FFC107]">★</span>
                <span className="text-[#FFC107]">★</span>
                <span className="text-[#FFC107]">★</span>
                <span className="text-[#FFC107]">★</span>
                <span className="text-[#FFC107]">☆</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-heading text-7xl font-bold text-[#1E293B]">
                  {csiScore.toFixed(1)}
                </span>
                <span className="text-lg text-[#6B7280] mt-1">out of 10</span>
              </div>
            </div>
            {/* Gradient Bar and Text */}
            <div className="w-full max-w-sm space-y-3 pt-2">
              <div className="h-2 w-full rounded-full bg-gradient-to-r from-[#10B981] via-[#F59E0B] to-[#F59E0B]" />
              <p className={`text-center text-base font-medium ${performanceBand.color}`}>
                {performanceBand.text}
              </p>
            </div>
          </div>
          
          {/* Right Panel: Line Chart */}
          <div className="flex-1 pl-8">
            <div className="flex flex-col gap-2 pb-4">
              <h4 className="font-body text-xl font-bold text-[#1E293B] text-center lg:text-left">
                Daily Customer Delight Rating Trend
              </h4>
            </div>
            
            {/* Chart Area */}
            <div className="relative w-full h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    margin={{ top: 20, right: 40, left: 0, bottom: 10 }} 
                  >
                    <CartesianGrid 
                      stroke="#E5E7EB" 
                      strokeWidth={1} 
                      horizontal={true} 
                      vertical={false}
                    />
                    
                    <XAxis 
                      dataKey="day" 
                      axisLine={{ stroke: '#E5E7EB', strokeWidth: 1 }}
                      tickLine={false}
                      tick={{ fontSize: 14, fill: '#6B7280' }}
                      padding={{ left: 20, right: 20 }}
                    />
                    
                    <YAxis 
                      domain={[0, 10]}
                      ticks={[0, 5, 10]}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 14, fill: '#6B7280' }}
                      label={{ value: 'Rating (out of 10)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#6B7280', fontSize: 14 } }}
                    />
                    
                    <Tooltip content={<CustomTooltip />} />
                    
                    <Legend content={<CustomLegend />} layout="horizontal" verticalAlign="bottom" align="center" />
                    
                    <Line
                      type="linear"
                      dataKey="rating"
                      name="Customer Delight Rating" 
                      stroke="#9D4EDD"
                      strokeWidth={3}
                      dot={<CustomDot />}
                      activeDot={{ r: 7, fill: "#9D4EDD", stroke: "#fff", strokeWidth: 2 }}
                      connectNulls={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}